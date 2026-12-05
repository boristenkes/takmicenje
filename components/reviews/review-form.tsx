"use client"

import { CircleCheckIcon } from "lucide-react"
import { startTransition, useActionState, useEffect, useRef } from "react"

import { submitReview, type ReviewState } from "@/app/bookings/actions"
import { FormError } from "@/components/auth/form-error"
import { StarRatingInput } from "@/components/reviews/star-rating-input"
import { TextareaField } from "@/components/textarea-field"
import { Button } from "@/components/ui/button"
import { REVIEW_LIMITS } from "@/lib/reviews"

const initialState: ReviewState = { status: "idle" }
const { comment } = REVIEW_LIMITS

// Recenzija vodiča posle ture: ocena 1–5 i komentar. Jedna po rezervaciji.
export function ReviewForm({ bookingId, guideFirstName }: { bookingId: string; guideFirstName: string }) {
  const [state, formAction, pending] = useActionState(submitReview, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status !== "error") return
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
    // Za ocenu fokus ide na prvu zvezdicu u grupi.
    ;(invalid?.querySelector<HTMLElement>("input") ?? invalid)?.focus()
  }, [state])

  if (state.status === "success") {
    return (
      <p role="status" className="flex items-center gap-2 text-sm font-medium">
        <CircleCheckIcon className="size-4 text-primary" />
        Thanks! Your review is now on {guideFirstName}&apos;s profile.
      </p>
    )
  }

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {}

  // Ručno slanje da React ne resetuje polja posle greške.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => formAction(formData))
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-4 rounded-xl border p-4">
      <input type="hidden" name="bookingId" value={bookingId} />
      <p className="font-medium">How was your ride with {guideFirstName}?</p>
      {state.status === "error" && <FormError message={state.message ?? null} />}
      <StarRatingInput name="rating" legend="Your rating" error={errors.rating?.[0]} />
      <TextareaField
        id={`comment-${bookingId}`}
        label="Your review"
        name="comment"
        rows={3}
        minLength={comment.min}
        maxLength={comment.max}
        placeholder="What did you ride, how did the guide work with your group, would you go again?"
        hint="Shown on the guide's profile with your first name."
        error={errors.comment?.[0]}
        required
      />
      <Button type="submit" className="w-fit" disabled={pending}>
        {pending ? "Posting…" : "Post review"}
      </Button>
    </form>
  )
}
