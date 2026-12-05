import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"

import { DEFAULT_USER_ROLE } from "@/lib/roles"

import { userRoleEnum } from "./enums"

// Better Auth `user` model. Vodič se postaje prijavom po gradu (guide_profiles), a
// `role` razlikuje samo obične korisnike i admine.
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  role: userRoleEnum("role").default(DEFAULT_USER_ROLE).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
}).enableRLS()
