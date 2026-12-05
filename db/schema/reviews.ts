import { sql } from "drizzle-orm"
import { check, index, pgTable, smallint, text, timestamp, uuid } from "drizzle-orm/pg-core"

import { bookings } from "./bookings"
import { guideProfiles } from "./guide-profiles"
import { users } from "./users"

// Recenzija vodiča posle ture: jedna po rezervaciji (unique na booking_id).
// `guideProfileId` je kopiran iz rezervacije da bi lista i prosek po profilu bili jednostavni upiti.
export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    bookingId: uuid("booking_id")
      .notNull()
      .unique()
      .references(() => bookings.id, { onDelete: "cascade" }),
    guideProfileId: uuid("guide_profile_id")
      .notNull()
      .references(() => guideProfiles.id, { onDelete: "cascade" }),
    authorId: uuid("author_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    rating: smallint("rating").notNull(),
    comment: text("comment").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("reviews_guide_profile_idx").on(table.guideProfileId, table.createdAt),
    check("reviews_rating_range", sql`${table.rating} between 1 and 5`),
  ],
).enableRLS()
