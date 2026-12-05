import { z } from "zod"

import { RATING_MAX, RATING_MIN, REVIEW_LIMITS } from "@/lib/reviews"

const { comment } = REVIEW_LIMITS

export const reviewSchema = z.object({
  bookingId: z.uuid(),
  rating: z.coerce
    .number<string>("Choose a rating.")
    .int("Choose a rating.")
    .min(RATING_MIN, "Choose a rating.")
    .max(RATING_MAX, "Choose a rating."),
  comment: z
    .string()
    .trim()
    .min(comment.min, `Tell other travellers a bit more — at least ${comment.min} characters.`)
    .max(comment.max, `Keep it under ${comment.max} characters.`),
})

export type ReviewField = keyof z.infer<typeof reviewSchema>

export function reviewFromFormData(form: FormData) {
  return {
    bookingId: form.get("bookingId") ?? "",
    rating: form.get("rating") ?? "",
    comment: form.get("comment") ?? "",
  }
}
