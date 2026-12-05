import "server-only"

import { and, arrayContains, desc, eq, lte, type SQL } from "drizzle-orm"
import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"
import { cities, guideProfiles, users } from "@/db/schema"
import { GUIDE_PROFILES_TAG } from "@/lib/queries/guide-profiles"
import { guideRatingsSubquery, ratingColumns } from "@/lib/queries/guide-ratings"
import type { GuideSearchFilters } from "@/lib/validations/guide-search"

export type GuideSearchResult = Awaited<ReturnType<typeof searchGuides>>[number]

type SearchOptions = Omit<GuideSearchFilters, "city"> & {
  /** Bez grada se pretražuju vodiči u svim gradovima. */
  cityId?: string
}

// Odobreni vodiči koji odgovaraju filterima. Keš se briše kad se neko
// prijavi za vodiča (updateTag(GUIDE_PROFILES_TAG) u server action-u).
export async function searchGuides({ cityId, ...filters }: SearchOptions) {
  "use cache"
  cacheLife("minutes")
  cacheTag(GUIDE_PROFILES_TAG)

  const conditions: SQL[] = [eq(guideProfiles.status, "approved")]
  if (cityId) conditions.push(eq(guideProfiles.cityId, cityId))
  if (filters.discipline) conditions.push(arrayContains(guideProfiles.disciplines, [filters.discipline]))
  if (filters.level) conditions.push(arrayContains(guideProfiles.levels, [filters.level]))
  if (filters.language) conditions.push(arrayContains(guideProfiles.languages, [filters.language]))
  if (filters.age !== undefined) conditions.push(lte(guideProfiles.minAge, filters.age))

  // Namerno bez emaila i drugih privatnih podataka korisnika.
  const ratings = guideRatingsSubquery()
  return db
    .select({
      id: guideProfiles.id,
      name: users.name,
      cityName: cities.name,
      image: users.image,
      headline: guideProfiles.headline,
      bio: guideProfiles.bio,
      area: guideProfiles.area,
      disciplines: guideProfiles.disciplines,
      levels: guideProfiles.levels,
      languages: guideProfiles.languages,
      minAge: guideProfiles.minAge,
      ridingSince: guideProfiles.ridingSince,
      instagram: guideProfiles.instagram,
      videoUrl: guideProfiles.videoUrl,
      ...ratingColumns(ratings),
    })
    .from(guideProfiles)
    .innerJoin(users, eq(users.id, guideProfiles.userId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .leftJoin(ratings, eq(ratings.guideProfileId, guideProfiles.id))
    .where(and(...conditions))
    .orderBy(desc(guideProfiles.createdAt))
}
