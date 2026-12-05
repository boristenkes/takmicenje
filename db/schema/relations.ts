import { relations } from "drizzle-orm"

import { accounts } from "./accounts"
import { sessions } from "./sessions"
import { users } from "./users"

// Relacije su na jednom mestu da tabele ne bi uvozile jedna drugu u krug.
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
}))

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}))

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, { fields: [accounts.userId], references: [users.id] }),
}))
