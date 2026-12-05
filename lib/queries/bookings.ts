import "server-only"

import { and, desc, eq, sql } from "drizzle-orm"
import { alias } from "drizzle-orm/pg-core"

import { db } from "@/db"
import { bookings, cities, guideProfiles, reviews, users } from "@/db/schema"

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
  hasOwnGear: bookings.hasOwnGear,
  createdAt: bookings.createdAt,
  guideProfileId: guideProfiles.id,
  cityName: cities.name,
  // Dan ture je prošao u vremenskoj zoni grada.
  tourPassed: sql<boolean>`${bookings.date} < (now() at time zone ${cities.timezone})::date`,
}

export type TouristBooking = Awaited<ReturnType<typeof getTouristBookings>>[number]
export type GuideRequest = Awaited<ReturnType<typeof getGuideRequests>>[number]

// Zahtevi koje je korisnik poslao kao turista.
export async function getTouristBookings(userId: string) {
  return db
    .select({
      ...bookingFields,
      guideName: guideUsers.name,
      guideImage: guideUsers.image,
      reviewRating: reviews.rating,
      reviewComment: reviews.comment,
    })
    .from(bookings)
    .innerJoin(guideProfiles, eq(guideProfiles.id, bookings.guideProfileId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .innerJoin(guideUsers, eq(guideUsers.id, guideProfiles.userId))
    .leftJoin(reviews, eq(reviews.bookingId, bookings.id))
    .where(eq(bookings.touristId, userId))
    .orderBy(desc(bookings.createdAt))
}

// Zahtevi koje je korisnik dobio kao vodič (u svim svojim gradovima).
export async function getGuideRequests(userId: string) {
  return db
    .select({
      ...bookingFields,
      touristName: touristUsers.name,
      touristImage: touristUsers.image,
      // Telefon turiste stiže do vodiča samo za prihvaćen zahtev; inače se uopšte ne šalje.
      touristPhone: sql<string | null>`case when ${bookings.status} = 'accepted' then ${bookings.phone} end`,
    })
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

// Stanje jedne rezervacije turiste za akcije (otkazivanje, recenzija).
// Vraća null ako rezervacija ne postoji ili ne pripada turisti.
export async function getTouristBookingState(bookingId: string, touristId: string) {
  const [row] = await db
    .select({
      status: bookings.status,
      guideProfileId: bookings.guideProfileId,
      guideUserId: guideProfiles.userId,
      tourPassed: bookingFields.tourPassed,
    })
    .from(bookings)
    .innerJoin(guideProfiles, eq(guideProfiles.id, bookings.guideProfileId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .where(and(eq(bookings.id, bookingId), eq(bookings.touristId, touristId)))
    .limit(1)
  return row ?? null
}
