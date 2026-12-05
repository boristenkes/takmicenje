import { formatDay } from "@/lib/dates"
import { formatDate } from "@/lib/utils"
import { NOTIFICATION_TARGET, type NotificationType } from "@/lib/notifications"

type NotificationData = {
  type: NotificationType
  bookingDate: string | null
  cityName: string | null
  touristName: string | null
  guideName: string | null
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
  }

  return { text: text[n.type], href: NOTIFICATION_TARGET[n.type] }
}

// Oblik za klijentske liste notifikacija (zvonce i /notifications).
export function toNotificationItem(n: NotificationData & { id: string; createdAt: Date; readAt: Date | null }) {
  return { id: n.id, ...describeNotification(n), date: formatDate(n.createdAt), read: n.readAt !== null }
}
