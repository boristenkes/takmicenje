"use client"

import { useTransition } from "react"

import { markAllNotificationsRead } from "@/app/notifications/actions"
import { cn } from "@/lib/utils"

export function MarkAllReadButton({ className }: { className?: string }) {
  const [pending, startTransition] = useTransition()
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => markAllNotificationsRead())}
      className={cn("text-xs text-muted-foreground hover:text-foreground disabled:opacity-50", className)}
    >
      {pending ? "Marking…" : "Mark all as read"}
    </button>
  )
}
