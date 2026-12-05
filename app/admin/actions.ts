"use server"

import { eq } from "drizzle-orm"
import { updateTag } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { guideProfiles } from "@/db/schema"
import { requireAdminAction } from "@/lib/authz"
import { REVIEW_NOTE_MAX } from "@/lib/guides"
import { GUIDE_PROFILES_TAG } from "@/lib/queries/guide-profiles"

export type ReviewState = { status: "idle" } | { status: "error"; message: string } | { status: "done" }

const reviewSchema = z.object({
  profileId: z.uuid(),
  decision: z.enum(["approved", "rejected"]),
  note: z
    .string()
    .trim()
    .max(REVIEW_NOTE_MAX, `Keep the note under ${REVIEW_NOTE_MAX} characters.`)
    .transform((v) => v || null),
})

// Odobravanje ili odbijanje prijave za vodiča. Odluka se može i promeniti kasnije.
export async function reviewGuideApplication(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const admin = await requireAdminAction()
  if (!admin) return { status: "error", message: "Only admins can review guides." }

  const parsed = reviewSchema.safeParse({
    profileId: formData.get("profileId"),
    decision: formData.get("decision"),
    note: formData.get("note") ?? "",
  })
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid request." }

  const { profileId, decision, note } = parsed.data
  const updated = await db
    .update(guideProfiles)
    .set({
      status: decision,
      // Napomena ima smisla samo uz odbijanje; pri odobravanju se briše.
      reviewNote: decision === "rejected" ? note : null,
      reviewedAt: new Date(),
      reviewedById: admin.user.id,
    })
    .where(eq(guideProfiles.id, profileId))
    .returning({ id: guideProfiles.id })

  if (updated.length === 0) return { status: "error", message: "This application no longer exists." }

  // Briše keš pretrage i javnih profila; Next uz to ponovo renderuje i admin stranicu.
  updateTag(GUIDE_PROFILES_TAG)
  return { status: "done" }
}
