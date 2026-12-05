"use client"

import { BellIcon } from "lucide-react"
import Link from "next/link"

import { MarkAllReadButton } from "@/components/notifications/mark-all-read-button"
import { NotificationList, type NotificationItem } from "@/components/notifications/notification-list"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export type { NotificationItem }

type NotificationMenuProps = { items: NotificationItem[]; unreadCount: number }

// Zvonce u navbaru: broj nepročitanih i poslednje notifikacije.
export function NotificationMenu({ items, unreadCount }: NotificationMenuProps) {
  const label = unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications"

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon" className="relative" aria-label={label} />}>
        <BellIcon />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[0.625rem] leading-none font-semibold text-white tabular-nums">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 gap-0 p-0">
        <div className="flex items-center justify-between border-b px-3 py-2.5">
          <p className="font-medium">Notifications</p>
          {unreadCount > 0 && <MarkAllReadButton />}
        </div>
        {items.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-muted-foreground">No notifications yet.</p>
        ) : (
          <NotificationList items={items} className="max-h-96 overflow-y-auto py-1" />
        )}
        <Link
          href="/notifications"
          className="block border-t px-3 py-2.5 text-center text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          See all notifications
        </Link>
      </PopoverContent>
    </Popover>
  )
}
