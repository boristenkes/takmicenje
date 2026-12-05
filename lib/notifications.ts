// Vrste notifikacija u aplikaciji. Tekst se ne čuva u bazi nego se sastavlja pri prikazu
// (iz vrste i povezane rezervacije), da bi kasnije mogao da se prevodi.

export const NOTIFICATION_TYPES = [
  "booking_requested", // vodiču: turista ga je izabrao
  "booking_accepted", // turisti: vodič je prihvatio
  "booking_declined", // turisti: vodič je odbio
  "booking_cancelled", // vodiču: turista je otkazao
  "review_received", // vodiču: turista je ostavio recenziju posle ture
] as const
export type NotificationType = (typeof NOTIFICATION_TYPES)[number]

// Gde vodi klik na notifikaciju. Recenzija vodi na javni profil vodiča, na listu recenzija.
export function notificationTarget(type: NotificationType, guideProfileId: string | null) {
  switch (type) {
    case "booking_requested":
    case "booking_cancelled":
      return "/guide-requests"
    case "booking_accepted":
    case "booking_declined":
      return "/bookings"
    case "review_received":
      return guideProfileId ? `/guides/${guideProfileId}#reviews` : "/guide-requests"
  }
}
