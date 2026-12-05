import { formatDay } from "@/lib/dates"
import { formatDate } from "@/lib/utils"
import { notificationTarget, type NotificationType } from "@/lib/notifications"

type NotificationData = {
  type: NotificationType
  bookingDate: string | null
  cityName: string | null
  touristName: string | null
  guideName: string | null
  guideProfileId: string | null
  reviewRating: number | null
}

// Tekst i link notifikacije, sastavljeni iz vrste i povezane rezervacije.
export function describeNotification(n: NotificationData) {
  const when = n.bookingDate ? ` on ${formatDay(n.bookingDate)}` : ""
  const where = n.cityName ? ` in ${n.cityName}` : ""
  const tourist = n.touristName ?? "A traveller"
  const guide = n.guideName ?? "Your guide"

  const text: Record<NotificationType, string> = {
    booking_requested: `${tourist} chose you as their guide${where}${when}.`,
    booking_accepted: `${guide} accepted your request${where}${when}.`,
    booking_declined: `${guide} declined your request${where}${when}.`,
    booking_cancelled: `${tourist} cancelled their request${where}${when}.`,
    review_received: n.reviewRating
      ? `${tourist} rated your tour${where} ${n.reviewRating}/5.`
      : `${tourist} left a review for your tour${where}.`,
  }

  return { text: text[n.type], href: notificationTarget(n.type, n.guideProfileId) }
}

// Oblik za klijentske liste notifikacija (zvonce i /notifications).
export function toNotificationItem(n: NotificationData & { id: string; createdAt: Date; readAt: Date | null }) {
  return { id: n.id, ...describeNotification(n), date: formatDate(n.createdAt), read: n.readAt !== null }
}
