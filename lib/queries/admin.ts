import "server-only"

import { asc, count, eq, sql } from "drizzle-orm"

import { db } from "@/db"
import { cities, guideProfiles, users } from "@/db/schema"
import type { GuideStatus } from "@/lib/guides"

// Upiti za admin panel. Nisu keširani: admin uvek vidi trenutno stanje.
// Pozivati samo posle provere admin uloge (requireAdminPage / requireAdminAction).

export type GuideApplication = Awaited<ReturnType<typeof getGuideApplications>>[number]

export async function getGuideApplications(status: GuideStatus) {
  return db
    .select({
      id: guideProfiles.id,
      status: guideProfiles.status,
      applicantName: users.name,
      applicantEmail: users.email,
      cityName: cities.name,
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
      reviewNote: guideProfiles.reviewNote,
      reviewedAt: guideProfiles.reviewedAt,
      createdAt: guideProfiles.createdAt,
    })
    .from(guideProfiles)
    .innerJoin(users, eq(users.id, guideProfiles.userId))
    .innerJoin(cities, eq(cities.id, guideProfiles.cityId))
    .where(eq(guideProfiles.status, status))
    // Na čekanju: najstarije prvo (red čekanja); ostalo: najskorije odluke prvo.
    .orderBy(
      status === "pending"
        ? asc(guideProfiles.createdAt)
        : sql`${guideProfiles.reviewedAt} desc nulls last, ${guideProfiles.createdAt} desc`,
    )
}

export async function getGuideApplicationCounts() {
  const rows = await db
    .select({ status: guideProfiles.status, total: count() })
    .from(guideProfiles)
    .groupBy(guideProfiles.status)

  const counts: Record<GuideStatus, number> = { pending: 0, approved: 0, rejected: 0 }
  for (const row of rows) counts[row.status] = row.total
  return counts
}
