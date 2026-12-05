import { sql } from "drizzle-orm"
import { boolean, date, index, pgTable, smallint, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core"

import { bookingStatusEnum, timeSlotEnum } from "./enums"
import { guideProfiles } from "./guide-profiles"
import { users } from "./users"

// Zahtev turiste vodiču za termin. Za sada bez ponude, cene i plaćanja; to se dodaje
// kad budu ponude i kalendar vodiča (docs/PROJECT.md).
export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    touristId: uuid("tourist_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    guideProfileId: uuid("guide_profile_id")
      .notNull()
      .references(() => guideProfiles.id, { onDelete: "cascade" }),
    // Kalendarski dan u gradu ture (vremenska zona grada), bez vremena.
    date: date("date", { mode: "string" }).notNull(),
    timeSlot: timeSlotEnum("time_slot").notNull(),
    participants: smallint("participants").notNull(),
    youngestAge: smallint("youngest_age").notNull(),
    message: text("message").notNull(),
    // Telefon turiste. Vodič ga vidi tek kad prihvati zahtev (lib/queries/bookings.ts).
    // Obavezan je u formi; u bazi može biti NULL samo za zahteve nastale pre ovog polja.
    phone: text("phone"),
    // Da li turista ima svoju opremu (vozilo, kaciga, štitnici...).
    hasOwnGear: boolean("has_own_gear").default(false).notNull(),
    status: bookingStatusEnum("status").default("requested").notNull(),
    // Opciona poruka vodiča uz prihvatanje ili odbijanje.
    guideResponse: text("guide_response"),
    respondedAt: timestamp("responded_at", { withTimezone: true }),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("bookings_tourist_idx").on(table.touristId, table.createdAt),
    index("bookings_guide_profile_idx").on(table.guideProfileId, table.status),
    // Turista može imati samo jedan zahtev na čekanju kod istog vodiča (u istom gradu).
    uniqueIndex("bookings_one_open_request_idx")
      .on(table.touristId, table.guideProfileId)
      .where(sql`${table.status} = 'requested'`),
  ],
).enableRLS()
