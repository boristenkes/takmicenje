import { NotificationMenu } from "@/components/notifications/notification-menu"
import { toNotificationItem } from "@/lib/notification-text"
import { getNotifications, getUnreadNotificationCount } from "@/lib/queries/notifications"

const RECENT_LIMIT = 6

// Učitava notifikacije za zvonce. Osvežava se pri učitavanju stranice i posle akcija
// (bez real-time, kao što je predviđeno za MVP).
export async function NotificationBell({ userId }: { userId: string }) {
  const [recent, unreadCount] = await Promise.all([
    getNotifications(userId, RECENT_LIMIT),
    getUnreadNotificationCount(userId),
  ])

  return <NotificationMenu items={recent.map(toNotificationItem)} unreadCount={unreadCount} />
}
