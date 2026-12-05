"use client"

import { CheckIcon, XIcon } from "lucide-react"
import { useActionState, useState } from "react"

import { reviewGuideApplication, type ReviewState } from "@/app/admin/actions"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { REVIEW_NOTE_MAX, type GuideStatus } from "@/lib/guides"

const initialState: ReviewState = { status: "idle" }

// Dugmad za odluku o prijavi. Odbijanje traži potvrdu i nudi opcionu napomenu za vodiča.
export function GuideReviewActions({ profileId, status }: { profileId: string; status: GuideStatus }) {
  const [state, formAction, pending] = useActionState(reviewGuideApplication, initialState)
  const [rejecting, setRejecting] = useState(false)
  const noteId = `note-${profileId}`

  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="profileId" value={profileId} />

      {rejecting && (
        <div className="grid gap-2">
          <label htmlFor={noteId} className="text-sm font-medium">
            Note for the applicant (optional)
          </label>
          <Textarea
            id={noteId}
            name="note"
            rows={3}
            maxLength={REVIEW_NOTE_MAX}
            placeholder="e.g. Please add more detail about how you work with beginners."
          />
        </div>
      )}

      {state.status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {rejecting ? (
          <>
            <Button type="submit" name="decision" value="rejected" variant="destructive" disabled={pending}>
              <XIcon />
              {pending ? "Rejecting…" : "Confirm rejection"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setRejecting(false)} disabled={pending}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            {status !== "approved" && (
              <Button type="submit" name="decision" value="approved" disabled={pending}>
                <CheckIcon />
                {pending ? "Saving…" : "Approve"}
              </Button>
            )}
            {status !== "rejected" && (
              <Button type="button" variant="outline" onClick={() => setRejecting(true)} disabled={pending}>
                <XIcon />
                Reject
              </Button>
            )}
          </>
        )}
      </div>
    </form>
  )
}
