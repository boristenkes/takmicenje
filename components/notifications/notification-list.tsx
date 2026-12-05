"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"

import { markNotificationRead } from "@/app/notifications/actions"
import { cn } from "@/lib/utils"

export type NotificationItem = {
  id: string
  text: string
  href: string
  date: string
  read: boolean
}

// Lista notifikacija (zvonce i /notifications). Klik označava pročitano i vodi na povezanu stranicu.
export function NotificationList({ items, className }: { items: NotificationItem[]; className?: string }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  function open(item: NotificationItem) {
    startTransition(async () => {
      if (!item.read) await markNotificationRead(item.id)
      router.push(item.href)
    })
  }

  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => open(item)}
            disabled={pending}
            className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left hover:bg-muted disabled:opacity-60"
          >
            <span
              aria-hidden
              className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.read ? "bg-transparent" : "bg-primary")}
            />
            <span className="grid gap-0.5">
              <span className={cn("text-sm", !item.read && "font-medium")}>
                {item.text}
                {!item.read && <span className="sr-only"> (unread)</span>}
              </span>
              <span className="text-xs text-muted-foreground">{item.date}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
