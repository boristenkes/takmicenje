import { index, pgTable, timestamp, uuid } from "drizzle-orm/pg-core"

import { bookings } from "./bookings"
import { notificationTypeEnum } from "./enums"
import { users } from "./users"

// Notifikacije u aplikaciji. Tekst se sastavlja pri prikazu iz `type` i povezane rezervacije.
export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: notificationTypeEnum("type").notNull(),
    bookingId: uuid("booking_id").references(() => bookings.id, { onDelete: "cascade" }),
    readAt: timestamp("read_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("notifications_user_idx").on(table.userId, table.createdAt)],
).enableRLS()
