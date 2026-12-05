import "server-only"

import { headers } from "next/headers"
import { cache } from "react"

import { auth } from "@/lib/auth"

// Trenutna sesija na serveru (ili null). `cache` sprečava više upita u istom zahtevu.
// Čita zaglavlja zahteva, pa komponenta koja je koristi mora biti unutar <Suspense>.
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() })
})
