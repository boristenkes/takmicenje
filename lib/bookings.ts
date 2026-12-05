// Pravila i opcije za zahteve za vođenje (rezervacije bez plaćanja).
// Deli ih šema baze, validacija, server action-i i UI.

export const BOOKING_STATUSES = ["requested", "accepted", "declined", "cancelled"] as const
export type BookingStatus = (typeof BOOKING_STATUSES)[number]

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  requested: "Request sent",
  accepted: "Accepted",
  declined: "Declined",
  cancelled: "Cancelled",
}

export const TIME_SLOTS = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "flexible", label: "I'm flexible" },
] as const
export type TimeSlot = (typeof TIME_SLOTS)[number]["value"]

export const TIME_SLOT_LABELS = Object.fromEntries(TIME_SLOTS.map((t) => [t.value, t.label])) as Record<
  TimeSlot,
  string
>

export const BOOKING_LIMITS = {
  participants: { min: 1, max: 10 },
  message: { min: 10, max: 1000 },
  response: { max: 500 },
  // Koliko unapred se može tražiti termin.
  maxDaysAhead: 365,
} as const

// Tekst uz checkbox za opremu u zahtevu (deli ga forma i prikaz zahteva).
export const OWN_GEAR = {
  label: "We have our own gear",
  description:
    "Everything needed for your ride: board, bike, scooter or skates, plus a helmet and pads where needed. Leave unchecked if you need help with gear.",
  yes: "Has own gear",
  no: "Needs gear",
} as const

// Ko može šta: turista otkazuje dok zahtev čeka ili je prihvaćen; vodič odgovara samo na zahtev koji čeka.
// Posle dana ture zahtev se više ne otkazuje; tada se ostavlja recenzija.
export const canTouristCancel = (status: BookingStatus, tourPassed = false) =>
  !tourPassed && (status === "requested" || status === "accepted")
// Recenzija: samo prihvaćen zahtev čiji je dan ture prošao (vidi lib/reviews.ts).
export const canTouristReview = (status: BookingStatus, tourPassed: boolean) => status === "accepted" && tourPassed
export const canGuideRespond = (status: BookingStatus) => status === "requested"
