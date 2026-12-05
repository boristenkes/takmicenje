import { relations } from "drizzle-orm"

import { accounts } from "./accounts"
import { cities } from "./cities"
import { guideProfiles } from "./guide-profiles"
import { sessions } from "./sessions"
import { users } from "./users"

// Relacije su na jednom mestu da tabele ne bi uvozile jedna drugu u krug.
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  guideProfiles: many(guideProfiles, { relationName: "guide" }),
  reviewedGuideProfiles: many(guideProfiles, { relationName: "reviewer" }),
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

export const guideProfilesRelations = relations(guideProfiles, ({ one }) => ({
  user: one(users, { fields: [guideProfiles.userId], references: [users.id], relationName: "guide" }),
  reviewedBy: one(users, {
    fields: [guideProfiles.reviewedById],
    references: [users.id],
    relationName: "reviewer",
  }),
  city: one(cities, { fields: [guideProfiles.cityId], references: [cities.id] }),
}))
