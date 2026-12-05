"use client"

import { CheckIcon, XIcon } from "lucide-react"
import { useActionState, useState } from "react"

import { respondToBooking, type BookingActionState } from "@/app/bookings/actions"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { BOOKING_LIMITS } from "@/lib/bookings"

const initialState: BookingActionState = { status: "idle" }
type Decision = "accepted" | "declined"

// Vodič prihvata ili odbija zahtev, uz opcionu poruku turisti.
export function BookingResponseActions({ bookingId, touristFirstName }: { bookingId: string; touristFirstName: string }) {
  const [state, formAction, pending] = useActionState(respondToBooking, initialState)
  const [decision, setDecision] = useState<Decision | null>(null)
  const noteId = `note-${bookingId}`

  if (!decision) {
    return (
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => setDecision("accepted")}>
          <CheckIcon />
          Accept
        </Button>
        <Button type="button" variant="outline" onClick={() => setDecision("declined")}>
          <XIcon />
          Decline
        </Button>
      </div>
    )
  }

  const accepting = decision === "accepted"
  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="bookingId" value={bookingId} />
      <input type="hidden" name="decision" value={decision} />
      <div className="grid gap-2">
        <label htmlFor={noteId} className="text-sm font-medium">
          Message to {touristFirstName} (optional)
        </label>
        <Textarea
          id={noteId}
          name="note"
          rows={3}
          maxLength={BOOKING_LIMITS.response.max}
          placeholder={
            accepting
              ? "e.g. Let's meet at 10:00 by the main square. Bring water and a helmet!"
              : "e.g. Sorry, I'm away that week. Try Marta, she guides in the same area."
          }
        />
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant={accepting ? "default" : "destructive"} disabled={pending}>
          {accepting ? <CheckIcon /> : <XIcon />}
          {pending ? "Sending…" : accepting ? "Confirm accept" : "Confirm decline"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => setDecision(null)} disabled={pending}>
          Back
        </Button>
      </div>
    </form>
  )
}
