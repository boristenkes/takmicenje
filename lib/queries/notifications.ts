import "server-only"

import { and, count, desc, eq, isNull } from "drizzle-orm"
import { alias } from "drizzle-orm/pg-core"

import { db } from "@/db"
import { bookings, cities, guideProfiles, notifications, reviews, users } from "@/db/schema"

const guideUsers = alias(users, "guide_users")
const touristUsers = alias(users, "tourist_users")

export type AppNotification = Awaited<ReturnType<typeof getNotifications>>[number]

// Notifikacije korisnika sa podacima rezervacije potrebnim za tekst.
export async function getNotifications(userId: string, limit = 50) {
  return db
    .select({
      id: notifications.id,
      type: notifications.type,
      readAt: notifications.readAt,
      createdAt: notifications.createdAt,
      bookingDate: bookings.date,
      guideProfileId: bookings.guideProfileId,
      reviewRating: reviews.rating,
      cityName: cities.name,
      touristName: touristUsers.name,
      guideName: guideUsers.name,
    })
    .from(notifications)
    .leftJoin(bookings, eq(bookings.id, notifications.bookingId))
    .leftJoin(guideProfiles, eq(guideProfiles.id, bookings.guideProfileId))
    .leftJoin(cities, eq(cities.id, guideProfiles.cityId))
    .leftJoin(touristUsers, eq(touristUsers.id, bookings.touristId))
    .leftJoin(guideUsers, eq(guideUsers.id, guideProfiles.userId))
    .leftJoin(reviews, eq(reviews.bookingId, bookings.id))
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit)
}

export async function getUnreadNotificationCount(userId: string) {
  const [row] = await db
    .select({ total: count() })
    .from(notifications)
    .where(and(eq(notifications.userId, userId), isNull(notifications.readAt)))
  return row?.total ?? 0
}
