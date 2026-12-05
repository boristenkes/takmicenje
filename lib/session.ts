import "server-only"

import { io } from "next/cache"
import { headers } from "next/headers"
import { cache } from "react"

import { auth } from "@/lib/auth"

// Trenutna sesija na serveru (ili null). `cache` sprečava više upita u istom zahtevu.
// Čita zaglavlja zahteva, pa komponenta koja je koristi mora biti unutar <Suspense>.
export const getSession = cache(async () => {
  const requestHeaders = await headers()
  // Better Auth proverava istek sesije sa `new Date()`; `io()` drži to van prerendera
  // (Next inače prijavi "unstable value new Date()"). Tokom zahteva se odmah razrešava.
  await io()
  return auth.api.getSession({ headers: requestHeaders })
})
