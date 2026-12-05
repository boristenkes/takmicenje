import "server-only"

import { and, asc, desc, eq, ne } from "drizzle-orm"
import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"
import { cities, guideProfiles, users } from "@/db/schema"
import { guideRatingsSubquery, ratingColumns } from "@/lib/queries/guide-ratings"

export const GUIDE_PROFILES_TAG = "guide-profiles"

// Profili vodiča jednog korisnika (svi statusi), sa nazivom grada.
export async function getGuideProfilesForUser(userId: string) {
  return db
    .select({
      id: guideProfiles.id,
      cityId: guideProfiles.cityId,
      cityName: cities.name,
      headline: guideProfiles.headline,
      status: guideProfiles.status,
      reviewNote: guideProfiles.reviewNote,
      createdAt: guideProfiles.createdAt,
    })
    .from(guideProfiles)
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .where(eq(guideProfiles.userId, userId))
    .orderBy(desc(guideProfiles.createdAt))
}

export async function hasGuideProfileInCity(userId: string, cityId: string) {
  const [row] = await db
    .select({ id: guideProfiles.id })
    .from(guideProfiles)
    .where(and(eq(guideProfiles.userId, userId), eq(guideProfiles.cityId, cityId)))
    .limit(1)
  return Boolean(row)
}

// Javni profil vodiča (samo odobren) sa ostalim gradovima u kojima isti korisnik vodi.
export async function getPublicGuideProfile(id: string) {
  "use cache"
  cacheLife("minutes")
  cacheTag(GUIDE_PROFILES_TAG)

  const ratings = guideRatingsSubquery()
  const [profile] = await db
    .select({
      id: guideProfiles.id,
      userId: guideProfiles.userId,
      name: users.name,
      image: users.image,
      cityName: cities.name,
      citySlug: cities.slug,
      cityTimezone: cities.timezone,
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
      memberSince: users.createdAt,
      ...ratingColumns(ratings),
    })
    .from(guideProfiles)
    .innerJoin(users, eq(users.id, guideProfiles.userId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .leftJoin(ratings, eq(ratings.guideProfileId, guideProfiles.id))
    .where(and(eq(guideProfiles.id, id), eq(guideProfiles.status, "approved")))
    .limit(1)

  if (!profile) return null
  // userId služi samo za upit ispod i ne vraća se stranici.
  const { userId, ...publicProfile } = profile

  const otherCities = await db
    .select({ id: guideProfiles.id, cityName: cities.name })
    .from(guideProfiles)
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .where(
      and(
        eq(guideProfiles.userId, userId),
        eq(guideProfiles.status, "approved"),
        ne(guideProfiles.id, profile.id),
      ),
    )
    .orderBy(asc(cities.name))

  return { ...publicProfile, otherCities }
}

export async function isGuideProfileOwner(profileId: string, userId: string) {
  const [row] = await db
    .select({ id: guideProfiles.id })
    .from(guideProfiles)
    .where(and(eq(guideProfiles.id, profileId), eq(guideProfiles.userId, userId)))
    .limit(1)
  return Boolean(row)
}
