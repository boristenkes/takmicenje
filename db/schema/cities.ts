import { char, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"

// Gradovi u kojima platforma radi. Termini se računaju u vremenskoj zoni grada,
// a cene u valuti grada (docs/PROJECT.md).
export const cities = pgTable("cities", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  countryCode: char("country_code", { length: 2 }).notNull(), // ISO 3166-1 alpha-2
  timezone: text("timezone").notNull(), // IANA, npr. "Europe/Madrid"
  currency: char("currency", { length: 3 }).notNull(), // ISO 4217, npr. "EUR"
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}).enableRLS()
