import { z } from "zod"

import { BOOKING_LIMITS, TIME_SLOTS } from "@/lib/bookings"
import { isValidPhone, tidyPhone } from "@/lib/phone"

const { participants, message, response } = BOOKING_LIMITS

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]]

// Zahtev turiste. Proveru datuma u odnosu na "danas" u gradu radi server action
// (zavisi od vremenske zone grada), a ovde samo format.
export const bookingRequestSchema = z.object({
  guideProfileId: z.uuid(),
  date: z.iso.date("Choose a date."),
  timeSlot: z.enum(values(TIME_SLOTS), "Choose a time of day."),
  participants: z.coerce
    .number<string>("Enter the number of riders.")
    .int("Enter a whole number.")
    .min(participants.min, `At least ${participants.min} rider.`)
    .max(participants.max, `For more than ${participants.max} riders, contact the guide after booking.`),
  youngestAge: z.coerce
    .number<string>("Enter an age.")
    .int("Enter a whole number.")
    .min(1, "Enter an age.")
    .max(120, "Enter a valid age."),
  message: z
    .string()
    .trim()
    .min(message.min, `Tell the guide a bit more — at least ${message.min} characters.`)
    .max(message.max, `Keep it under ${message.max} characters.`),
  phone: z
    .string()
    .transform(tidyPhone)
    .pipe(
      z
        .string()
        .min(1, "Enter a phone number.")
        .refine(isValidPhone, "Enter the number with country code, e.g. +381 64 123 4567."),
    ),
  // Checkbox šalje "on" kad je čekiran, a ništa kad nije.
  hasOwnGear: z.boolean(),
})

export type BookingRequestField = keyof z.infer<typeof bookingRequestSchema>

export function bookingRequestFromFormData(form: FormData) {
  return {
    guideProfileId: form.get("guideProfileId") ?? "",
    date: form.get("date") ?? "",
    timeSlot: form.get("timeSlot") ?? "",
    participants: form.get("participants") ?? "",
    youngestAge: form.get("youngestAge") ?? "",
    message: form.get("message") ?? "",
    phone: form.get("phone") ?? "",
    hasOwnGear: form.get("hasOwnGear") === "on",
  }
}

export const guideResponseSchema = z.object({
  bookingId: z.uuid(),
  decision: z.enum(["accepted", "declined"]),
  note: z
    .string()
    .trim()
    .max(response.max, `Keep it under ${response.max} characters.`)
    .transform((v) => v || null),
})
