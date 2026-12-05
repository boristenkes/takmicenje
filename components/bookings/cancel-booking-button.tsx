"use client"

import { useActionState, useState } from "react"

import { cancelBooking, type BookingActionState } from "@/app/bookings/actions"
import { Button } from "@/components/ui/button"

const initialState: BookingActionState = { status: "idle" }

// Otkazivanje zahteva uz potvrdu u dva koraka.
export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const [state, formAction, pending] = useActionState(cancelBooking, initialState)
  const [confirming, setConfirming] = useState(false)

  return (
    <form action={formAction} className="grid gap-2">
      <input type="hidden" name="bookingId" value={bookingId} />
      {state.status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {confirming ? (
          <>
            <span className="text-sm text-muted-foreground">Cancel this request?</span>
            <Button type="submit" variant="destructive" size="sm" disabled={pending}>
              {pending ? "Cancelling…" : "Yes, cancel"}
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)} disabled={pending}>
              Keep it
            </Button>
          </>
        ) : (
          <Button type="button" variant="outline" size="sm" onClick={() => setConfirming(true)}>
            Cancel request
          </Button>
        )}
      </div>
    </form>
  )
}
