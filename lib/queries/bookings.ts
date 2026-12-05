import "server-only"

import { desc, eq } from "drizzle-orm"
import { alias } from "drizzle-orm/pg-core"

import { db } from "@/db"
import { bookings, cities, guideProfiles, users } from "@/db/schema"

// Liste rezervacija su vezane za korisnika i nisu keširane.
// Kontakt podaci (email) se ne vraćaju: komunikacija ide kroz aplikaciju (docs/PROJECT.md).

const guideUsers = alias(users, "guide_users")
const touristUsers = alias(users, "tourist_users")

const bookingFields = {
  id: bookings.id,
  date: bookings.date,
  timeSlot: bookings.timeSlot,
  participants: bookings.participants,
  youngestAge: bookings.youngestAge,
  message: bookings.message,
  status: bookings.status,
  guideResponse: bookings.guideResponse,
  createdAt: bookings.createdAt,
  guideProfileId: guideProfiles.id,
  cityName: cities.name,
}

export type TouristBooking = Awaited<ReturnType<typeof getTouristBookings>>[number]
export type GuideRequest = Awaited<ReturnType<typeof getGuideRequests>>[number]

// Zahtevi koje je korisnik poslao kao turista.
export async function getTouristBookings(userId: string) {
  return db
    .select({ ...bookingFields, guideName: guideUsers.name, guideImage: guideUsers.image })
    .from(bookings)
    .innerJoin(guideProfiles, eq(guideProfiles.id, bookings.guideProfileId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .innerJoin(guideUsers, eq(guideUsers.id, guideProfiles.userId))
    .where(eq(bookings.touristId, userId))
    .orderBy(desc(bookings.createdAt))
}

// Zahtevi koje je korisnik dobio kao vodič (u svim svojim gradovima).
export async function getGuideRequests(userId: string) {
  return db
    .select({ ...bookingFields, touristName: touristUsers.name, touristImage: touristUsers.image })
    .from(bookings)
    .innerJoin(guideProfiles, eq(guideProfiles.id, bookings.guideProfileId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .innerJoin(touristUsers, eq(touristUsers.id, bookings.touristId))
    .where(eq(guideProfiles.userId, userId))
    .orderBy(desc(bookings.createdAt))
}

// Da li je korisnik vodič (ima bar jednu prijavu) — za link "Guide requests".
export async function hasGuideProfile(userId: string) {
  const [row] = await db
    .select({ id: guideProfiles.id })
    .from(guideProfiles)
    .where(eq(guideProfiles.userId, userId))
    .limit(1)
  return Boolean(row)
}
