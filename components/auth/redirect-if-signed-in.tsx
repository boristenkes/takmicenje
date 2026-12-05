import { redirect } from "next/navigation"

import { getSession } from "@/lib/session"

// Prijavljenog korisnika vraća sa /login i /register. Renderovati unutar <Suspense>.
export async function RedirectIfSignedIn({ to = "/" }: { to?: string }) {
  const session = await getSession()
  if (session) redirect(to)
  return null
}
