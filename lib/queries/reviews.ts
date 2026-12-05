import "server-only"

import { desc, eq } from "drizzle-orm"
import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"
import { reviews, users } from "@/db/schema"
import { GUIDE_PROFILES_TAG } from "@/lib/queries/guide-profiles"
import { shortName } from "@/lib/reviews"

export type GuideReview = Awaited<ReturnType<typeof getGuideReviews>>[number]

// Javne recenzije jednog profila vodiča, najnovije prve. Autor se prikazuje kao "Ime P.".
export async function getGuideReviews(guideProfileId: string) {
  "use cache"
  cacheLife("minutes")
  cacheTag(GUIDE_PROFILES_TAG)

  const rows = await db
    .select({
      id: reviews.id,
      rating: reviews.rating,
      comment: reviews.comment,
      createdAt: reviews.createdAt,
      authorName: users.name,
      authorImage: users.image,
    })
    .from(reviews)
    .innerJoin(users, eq(users.id, reviews.authorId))
    .where(eq(reviews.guideProfileId, guideProfileId))
    .orderBy(desc(reviews.createdAt))

  return rows.map(({ authorName, ...r }) => ({ ...r, authorName: shortName(authorName) }))
}
