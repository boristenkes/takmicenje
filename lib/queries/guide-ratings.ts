import "server-only"

import { sql } from "drizzle-orm"

import { db } from "@/db"
import { reviews } from "@/db/schema"

// Prosek i broj recenzija po profilu vodiča, kao podupit za JOIN u pretrazi i na profilu.
// Kastovi u SQL-u (float8, int) daju JS brojeve bez dodatnog mapiranja.
export function guideRatingsSubquery() {
  return db
    .select({
      guideProfileId: reviews.guideProfileId,
      average: sql<number>`avg(${reviews.rating})::float8`.as("rating_average"),
      count: sql<number>`count(*)::int`.as("rating_count"),
    })
    .from(reviews)
    .groupBy(reviews.guideProfileId)
    .as("guide_ratings")
}

// Kolone za SELECT posle leftJoin(ratings, ...): bez recenzija je prosek null, a broj 0.
export function ratingColumns(ratings: ReturnType<typeof guideRatingsSubquery>) {
  return {
    ratingAverage: sql<number | null>`${ratings.average}`,
    ratingCount: sql<number>`coalesce(${ratings.count}, 0)`,
  }
}
