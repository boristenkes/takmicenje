import type { Metadata } from "next"

import { MarkAllReadButton } from "@/components/notifications/mark-all-read-button"
import { NotificationList } from "@/components/notifications/notification-list"
import { EmptyState, PageIntro, PageShell } from "@/components/page-shell"
import { requireSessionPage } from "@/lib/authz"
import { toNotificationItem } from "@/lib/notification-text"
import { getNotifications } from "@/lib/queries/notifications"

export const metadata: Metadata = { title: "Notifications", robots: { index: false } }

export default function NotificationsPage() {
  return (
    <PageShell width="max-w-2xl">
      <Notifications />
    </PageShell>
  )
}

async function Notifications() {
  const session = await requireSessionPage("/notifications")
  const items = (await getNotifications(session.user.id)).map(toNotificationItem)
  const hasUnread = items.some((i) => !i.read)

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageIntro title="Notifications" />
        {hasUnread && <MarkAllReadButton className="text-sm" />}
      </div>
      {items.length === 0 ? (
        <EmptyState>
          <p>No notifications yet.</p>
        </EmptyState>
      ) : (
        <NotificationList items={items} className="divide-y overflow-hidden rounded-2xl border bg-card" />
      )}
    </>
  )
}
