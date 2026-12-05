"use client"

import { CircleCheckIcon } from "lucide-react"
import Link from "next/link"
import { startTransition, useActionState, useEffect, useRef } from "react"

import { requestBooking, type BookingRequestState } from "@/app/bookings/actions"
import { FormError } from "@/components/auth/form-error"
import { CheckboxField } from "@/components/checkbox-field"
import { Field, fieldDescribedBy } from "@/components/field"
import { FormField } from "@/components/form-field"
import { TextareaField } from "@/components/textarea-field"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BOOKING_LIMITS, OWN_GEAR, TIME_SLOTS } from "@/lib/bookings"

type BookingRequestFormProps = {
  guideProfileId: string
  guideFirstName: string
  minAge: number
  /** Najraniji i najkasniji dan za termin (YYYY-MM-DD), u vremenskoj zoni grada. */
  minDate: string
  maxDate: string
}

const initialState: BookingRequestState = { status: "idle" }
const { participants, message } = BOOKING_LIMITS

// Turista bira vodiča: termin, broj vozača i poruka. Vodič dobija notifikaciju.
export function BookingRequestForm({ guideProfileId, guideFirstName, minAge, minDate, maxDate }: BookingRequestFormProps) {
  const [state, formAction, pending] = useActionState(requestBooking, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status !== "error") return
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  if (state.status === "success") {
    return (
      <div role="status" className="grid gap-3">
        <CircleCheckIcon className="size-7 text-primary" />
        <p className="font-semibold">Request sent to {guideFirstName}!</p>
        <p className="text-sm text-muted-foreground">
          You&apos;ll get a notification when {guideFirstName} accepts or declines.
        </p>
        <Button variant="outline" nativeButton={false} render={<Link href="/bookings" />}>
          View my bookings
        </Button>
      </div>
    )
  }

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {}
  const err = (field: keyof typeof errors) => errors[field]?.[0]

  // Ručno slanje da React ne resetuje polja posle greške.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => formAction(formData))
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-4">
      <input type="hidden" name="guideProfileId" value={guideProfileId} />
      {state.status === "error" && <FormError message={state.message ?? null} />}

      <FormField label="Date" name="date" type="date" min={minDate} max={maxDate} error={err("date")} required />

      <Field label="Time of day" htmlFor="timeSlot" error={err("timeSlot")}>
        <Select name="timeSlot" defaultValue="flexible" items={TIME_SLOTS}>
          <SelectTrigger
            id="timeSlot"
            className="h-10 w-full"
            aria-invalid={err("timeSlot") ? true : undefined}
            aria-describedby={fieldDescribedBy("timeSlot", { error: err("timeSlot") })}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TIME_SLOTS.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <FormField
          label="Riders"
          name="participants"
          type="number"
          inputMode="numeric"
          min={participants.min}
          max={participants.max}
          defaultValue={1}
          error={err("participants")}
          required
        />
        <FormField
          label="Youngest rider's age"
          name="youngestAge"
          type="number"
          inputMode="numeric"
          min={minAge}
          max={120}
          error={err("youngestAge")}
          required
        />
      </div>
      <p className="-mt-2 text-xs text-muted-foreground">
        {guideFirstName} rides with ages {minAge}+. Riders under 18 come with a parent or guardian.
      </p>

      <CheckboxField name="hasOwnGear" label={OWN_GEAR.label} description={OWN_GEAR.description} />

      <FormField
        label="Phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        placeholder="+381 64 123 4567"
        hint={`With country code. ${guideFirstName} sees it only after accepting your request.`}
        error={err("phone")}
        required
      />

      <TextareaField
        label={`Message to ${guideFirstName}`}
        name="message"
        rows={4}
        minLength={message.min}
        maxLength={message.max}
        placeholder="Who's riding, their level, what you'd like to see…"
        error={err("message")}
        required
      />

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending…" : `Choose ${guideFirstName} as your guide`}
      </Button>
    </form>
  )
}
