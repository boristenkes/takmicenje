import "server-only"

import { notFound, redirect } from "next/navigation"

import { authHref } from "@/lib/redirect"
import type { UserRole } from "@/lib/roles"
import { getSession } from "@/lib/session"

type Session = NonNullable<Awaited<ReturnType<typeof getSession>>>

export function isAdmin(session: Session | null): session is Session {
  return (session?.user.role as UserRole | undefined) === "admin"
}

// Za stranice: neprijavljen korisnik ide na login, a prijavljen bez admin uloge dobija 404
// (da se ne otkriva da admin panel postoji).
export async function requireAdminPage(redirectTo: string) {
  const session = await getSession()
  if (!session) redirect(authHref("/login", redirectTo))
  if (!isAdmin(session)) notFound()
  return session
}

// Za server action-e: provera se ponavlja na serveru za svaku akciju, nezavisno od UI-ja.
export async function requireAdminAction() {
  const session = await getSession()
  return isAdmin(session) ? session : null
}

// Za stranice koje traže samo prijavljenog korisnika.
export async function requireSessionPage(redirectTo: string) {
  const session = await getSession()
  if (!session) redirect(authHref("/login", redirectTo))
  return session
}
