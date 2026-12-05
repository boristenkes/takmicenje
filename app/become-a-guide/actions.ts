"use server"

import { eq } from "drizzle-orm"
import { updateTag } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { cities, guideProfiles } from "@/db/schema"
import { GUIDE_PROFILES_TAG, hasGuideProfileInCity } from "@/lib/queries/guide-profiles"
import { getSession } from "@/lib/session"
import {
  guideApplicationFromFormData,
  guideApplicationSchema,
  type GuideApplicationField,
} from "@/lib/validations/guide-profile"

export type GuideApplicationState =
  | { status: "idle" }
  | {
      status: "error"
      message?: string
      fieldErrors?: Partial<Record<GuideApplicationField, string[]>>
    }
  | { status: "success"; cityName: string }

const ALREADY_GUIDE = "You're already a guide in this city."

export async function applyAsGuide(
  _prev: GuideApplicationState,
  formData: FormData,
): Promise<GuideApplicationState> {
  // Korisnik se uvek uzima iz sesije, nikad iz forme.
  const session = await getSession()
  if (!session) return { status: "error", message: "Please log in to apply." }

  const parsed = guideApplicationSchema.safeParse(guideApplicationFromFormData(formData))
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    }
  }

  const data = parsed.data
  const userId = session.user.id

  const [city] = await db
    .select({ name: cities.name })
    .from(cities)
    .where(eq(cities.id, data.cityId))
    .limit(1)
  if (!city) return { status: "error", fieldErrors: { cityId: ["Choose a city from the list."] } }

  if (await hasGuideProfileInCity(userId, data.cityId)) {
    return { status: "error", fieldErrors: { cityId: [ALREADY_GUIDE] } }
  }

  try {
    await db.insert(guideProfiles).values({ ...data, userId })
  } catch (error) {
    // Dva istovremena slanja: unique (user_id, city_id) odbija drugo.
    if (isUniqueViolation(error)) return { status: "error", fieldErrors: { cityId: [ALREADY_GUIDE] } }
    throw error
  }

  updateTag(GUIDE_PROFILES_TAG)
  return { status: "success", cityName: city.name }
}

function isUniqueViolation(error: unknown) {
  const cause = error instanceof Error && "cause" in error ? error.cause : error
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23505"
}
