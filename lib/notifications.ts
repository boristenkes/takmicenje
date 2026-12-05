// Vrste notifikacija u aplikaciji. Tekst se ne čuva u bazi nego se sastavlja pri prikazu
// (iz vrste i povezane rezervacije), da bi kasnije mogao da se prevodi.

export const NOTIFICATION_TYPES = [
  "booking_requested", // vodiču: turista ga je izabrao
  "booking_accepted", // turisti: vodič je prihvatio
  "booking_declined", // turisti: vodič je odbio
  "booking_cancelled", // vodiču: turista je otkazao
] as const
export type NotificationType = (typeof NOTIFICATION_TYPES)[number]

// Gde vodi klik na notifikaciju.
export const NOTIFICATION_TARGET: Record<NotificationType, "/bookings" | "/guide-requests"> = {
  booking_requested: "/guide-requests",
  booking_cancelled: "/guide-requests",
  booking_accepted: "/bookings",
  booking_declined: "/bookings",
}
