import "server-only"

import { asc } from "drizzle-orm"
import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"
import { cities } from "@/db/schema"

export type City = Awaited<ReturnType<typeof getCities>>[number]

// Gradovi se retko menjaju, pa se lista kešira.
export async function getCities() {
  "use cache"
  cacheLife("hours")
  cacheTag("cities")

  return db
    .select({ id: cities.id, slug: cities.slug, name: cities.name, countryCode: cities.countryCode })
    .from(cities)
    .orderBy(asc(cities.name))
}
