import {
  index,
  integer,
  pgTable,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core"

import { DEFAULT_GUIDE_STATUS } from "@/lib/guides"

import { cities } from "./cities"
import { disciplineEnum, guideStatusEnum, skillLevelEnum } from "./enums"
import { users } from "./users"

// Profil vodiča u jednom gradu. Korisnik može biti vodič u više gradova,
// sa posebnim opisom za svaki, ali najviše jednom po gradu.
export const guideProfiles = pgTable(
  "guide_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    cityId: uuid("city_id")
      .notNull()
      .references(() => cities.id, { onDelete: "restrict" }),
    headline: text("headline").notNull(),
    bio: text("bio").notNull(),
    // Okvirna zona grada (javno). Tačno mesto sastanka ide uz ponudu i vidi se tek posle potvrde.
    area: text("area"),
    disciplines: disciplineEnum("disciplines").array().notNull(),
    levels: skillLevelEnum("levels").array().notNull(),
    languages: text("languages").array().notNull(), // ISO 639-1 kodovi
    minAge: smallint("min_age").notNull(),
    ridingSince: integer("riding_since"),
    instagram: text("instagram"), // korisničko ime, bez @
    videoUrl: text("video_url"),
    status: guideStatusEnum("status").default(DEFAULT_GUIDE_STATUS).notNull(),
    // Odluka admina: ko je i kada pregledao prijavu i napomena koju vidi podnosilac.
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewedById: uuid("reviewed_by_id").references(() => users.id, { onDelete: "set null" }),
    reviewNote: text("review_note"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("guide_profiles_user_city_idx").on(table.userId, table.cityId),
    // Pretraga: odobreni vodiči u gradu.
    index("guide_profiles_city_status_idx").on(table.cityId, table.status),
  ],
).enableRLS()
