import { relations } from "drizzle-orm"

import { accounts } from "./accounts"
import { bookings } from "./bookings"
import { cities } from "./cities"
import { guideProfiles } from "./guide-profiles"
import { notifications } from "./notifications"
import { sessions } from "./sessions"
import { users } from "./users"

// Relacije su na jednom mestu da tabele ne bi uvozile jedna drugu u krug.
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  guideProfiles: many(guideProfiles, { relationName: "guide" }),
  reviewedGuideProfiles: many(guideProfiles, { relationName: "reviewer" }),
  bookings: many(bookings),
  notifications: many(notifications),
}))

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}))

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, { fields: [accounts.userId], references: [users.id] }),
}))

export const citiesRelations = relations(cities, ({ many }) => ({
  guideProfiles: many(guideProfiles),
}))

export const guideProfilesRelations = relations(guideProfiles, ({ one, many }) => ({
  user: one(users, { fields: [guideProfiles.userId], references: [users.id], relationName: "guide" }),
  reviewedBy: one(users, {
    fields: [guideProfiles.reviewedById],
    references: [users.id],
    relationName: "reviewer",
  }),
  city: one(cities, { fields: [guideProfiles.cityId], references: [cities.id] }),
  bookings: many(bookings),
}))

export const bookingsRelations = relations(bookings, ({ one, many }) => ({
  tourist: one(users, { fields: [bookings.touristId], references: [users.id] }),
  guideProfile: one(guideProfiles, { fields: [bookings.guideProfileId], references: [guideProfiles.id] }),
  notifications: many(notifications),
}))

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, { fields: [notifications.userId], references: [users.id] }),
  booking: one(bookings, { fields: [notifications.bookingId], references: [bookings.id] }),
}))
