"use server"

import { and, eq, inArray } from "drizzle-orm"
import { refresh, updateTag } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { bookings, cities, guideProfiles, notifications, reviews } from "@/db/schema"
import { BOOKING_LIMITS, canTouristReview, type BookingStatus } from "@/lib/bookings"
import { addDays, todayInTimeZone } from "@/lib/dates"
import { isUniqueViolation } from "@/lib/db-errors"
import { getTouristBookingState } from "@/lib/queries/bookings"
import { GUIDE_PROFILES_TAG } from "@/lib/queries/guide-profiles"
import { getSession } from "@/lib/session"
import {
  bookingRequestFromFormData,
  bookingRequestSchema,
  guideResponseSchema,
  type BookingRequestField,
} from "@/lib/validations/booking"
import { reviewFromFormData, reviewSchema, type ReviewField } from "@/lib/validations/review"

export type BookingRequestState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors?: Partial<Record<BookingRequestField, string[]>> }
  | { status: "success" }

export type BookingActionState = { status: "idle" } | { status: "error"; message: string } | { status: "done" }

// Turista bira vodiča: pravi zahtev i šalje notifikaciju vodiču (u jednoj transakciji).
export async function requestBooking(
  _prev: BookingRequestState,
  formData: FormData,
): Promise<BookingRequestState> {
  const session = await getSession()
  if (!session) return { status: "error", message: "Please log in to request a guide." }

  const parsed = bookingRequestSchema.safeParse(bookingRequestFromFormData(formData))
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    }
  }
  const data = parsed.data

  const [guide] = await db
    .select({ userId: guideProfiles.userId, minAge: guideProfiles.minAge, timezone: cities.timezone })
    .from(guideProfiles)
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .where(and(eq(guideProfiles.id, data.guideProfileId), eq(guideProfiles.status, "approved")))
    .limit(1)

  if (!guide) return { status: "error", message: "This guide is no longer available." }
  if (guide.userId === session.user.id) return { status: "error", message: "You can't book yourself." }

  // "Danas" se računa u vremenskoj zoni grada ture.
  const today = todayInTimeZone(guide.timezone)
  if (data.date < today) return fieldError("date", "Choose today or a later date.")
  if (data.date > addDays(today, BOOKING_LIMITS.maxDaysAhead)) {
    return fieldError("date", "Choose a date within the next year.")
  }
  if (data.youngestAge < guide.minAge) {
    return fieldError("youngestAge", `This guide rides with riders aged ${guide.minAge} and up.`)
  }

  try {
    await db.transaction(async (tx) => {
      const [booking] = await tx
        .insert(bookings)
        .values({ ...data, touristId: session.user.id })
        .returning({ id: bookings.id })
      await tx.insert(notifications).values({ userId: guide.userId, type: "booking_requested", bookingId: booking.id })
    })
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { status: "error", message: "You already have a pending request with this guide." }
    }
    throw error
  }

  return { status: "success" }
}

function fieldError(field: BookingRequestField, message: string): BookingRequestState {
  return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { [field]: [message] } }
}

// Turista otkazuje svoj zahtev (dok čeka ili kad je prihvaćen); vodič dobija notifikaciju.
export async function cancelBooking(_prev: BookingActionState, formData: FormData): Promise<BookingActionState> {
  const session = await getSession()
  if (!session) return { status: "error", message: "Please log in." }

  const bookingId = z.uuid().safeParse(formData.get("bookingId"))
  if (!bookingId.success) return { status: "error", message: "Invalid request." }

  // Posle dana ture zahtev se ne otkazuje (tada se ostavlja recenzija).
  const current = await getTouristBookingState(bookingId.data, session.user.id)
  if (current?.tourPassed) return { status: "error", message: "This tour has already taken place." }

  const cancellable: BookingStatus[] = ["requested", "accepted"]
  const done = await db.transaction(async (tx) => {
    // Uslov u WHERE (vlasnik + status) štiti i od istovremenih promena.
    const [booking] = await tx
      .update(bookings)
      .set({ status: "cancelled", cancelledAt: new Date() })
      .where(
        and(
          eq(bookings.id, bookingId.data),
          eq(bookings.touristId, session.user.id),
          inArray(bookings.status, cancellable),
        ),
      )
      .returning({ id: bookings.id, guideProfileId: bookings.guideProfileId })
    if (!booking) return false

    const [guide] = await tx
      .select({ userId: guideProfiles.userId })
      .from(guideProfiles)
      .where(eq(guideProfiles.id, booking.guideProfileId))
    if (guide) {
      await tx.insert(notifications).values({ userId: guide.userId, type: "booking_cancelled", bookingId: booking.id })
    }
    return true
  })

  if (!done) return { status: "error", message: "This request can no longer be cancelled." }
  refresh()
  return { status: "done" }
}

// Vodič prihvata ili odbija zahtev koji čeka; turista dobija notifikaciju.
export async function respondToBooking(_prev: BookingActionState, formData: FormData): Promise<BookingActionState> {
  const session = await getSession()
  if (!session) return { status: "error", message: "Please log in." }

  const parsed = guideResponseSchema.safeParse({
    bookingId: formData.get("bookingId"),
    decision: formData.get("decision"),
    note: formData.get("note") ?? "",
  })
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid request." }
  const { bookingId, decision, note } = parsed.data

  const done = await db.transaction(async (tx) => {
    // Samo vlasnik profila vodiča na koji se zahtev odnosi.
    const [owned] = await tx
      .select({ id: bookings.id, touristId: bookings.touristId })
      .from(bookings)
      .innerJoin(guideProfiles, eq(guideProfiles.id, bookings.guideProfileId))
      .where(and(eq(bookings.id, bookingId), eq(guideProfiles.userId, session.user.id)))
      .limit(1)
    if (!owned) return false

    const [updated] = await tx
      .update(bookings)
      .set({ status: decision, guideResponse: note, respondedAt: new Date() })
      .where(and(eq(bookings.id, bookingId), eq(bookings.status, "requested")))
      .returning({ id: bookings.id })
    if (!updated) return false

    await tx.insert(notifications).values({
      userId: owned.touristId,
      type: decision === "accepted" ? "booking_accepted" : "booking_declined",
      bookingId,
    })
    return true
  })

  if (!done) return { status: "error", message: "This request can no longer be answered." }
  refresh()
  return { status: "done" }
}

export type ReviewState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors?: Partial<Record<ReviewField, string[]>> }
  | { status: "success" }

// Turista ocenjuje vodiča posle prihvaćene ture čiji je dan prošao; jednom po rezervaciji.
export async function submitReview(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const session = await getSession()
  if (!session) return { status: "error", message: "Please log in." }

  const parsed = reviewSchema.safeParse(reviewFromFormData(formData))
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    }
  }
  const { bookingId, rating, comment } = parsed.data

  const booking = await getTouristBookingState(bookingId, session.user.id)
  if (!booking || !canTouristReview(booking.status, booking.tourPassed)) {
    return { status: "error", message: "You can review a guide only after an accepted tour has taken place." }
  }

  try {
    await db.transaction(async (tx) => {
      await tx.insert(reviews).values({
        bookingId,
        guideProfileId: booking.guideProfileId,
        authorId: session.user.id,
        rating,
        comment,
      })
      await tx.insert(notifications).values({ userId: booking.guideUserId, type: "review_received", bookingId })
    })
  } catch (error) {
    if (isUniqueViolation(error)) return { status: "error", message: "You've already reviewed this tour." }
    throw error
  }

  // Prosek i lista recenzija su u kešu profila i pretrage; updateTag osvežava i trenutnu stranicu.
  updateTag(GUIDE_PROFILES_TAG)
  return { status: "success" }
}
