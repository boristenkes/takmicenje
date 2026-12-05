"use server"

import { and, eq, isNull } from "drizzle-orm"
import { refresh } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { notifications } from "@/db/schema"
import { getSession } from "@/lib/session"

// Označava jednu notifikaciju kao pročitanu (samo ako pripada korisniku).
export async function markNotificationRead(notificationId: string) {
  const session = await getSession()
  const id = z.uuid().safeParse(notificationId)
  if (!session || !id.success) return

  await db
    .update(notifications)
    .set({ readAt: new Date() })
    .where(
      and(eq(notifications.id, id.data), eq(notifications.userId, session.user.id), isNull(notifications.readAt)),
    )
  refresh()
}

export async function markAllNotificationsRead() {
  const session = await getSession()
  if (!session) return

  await db
    .update(notifications)
    .set({ readAt: new Date() })
    .where(and(eq(notifications.userId, session.user.id), isNull(notifications.readAt)))
  refresh()
}
