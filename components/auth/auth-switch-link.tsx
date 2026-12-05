"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

import { authHref } from "@/lib/redirect"

type AuthSwitchLinkProps = { to: "/login" | "/register"; children: React.ReactNode }

const className = "font-medium text-foreground underline-offset-4 hover:underline"

// Link između /login i /register koji zadržava `?redirectTo`. Čitanje URL-a je u
// <Suspense>, a dok se ne učita prikazuje se isti link bez parametra.
export function AuthSwitchLink({ to, children }: AuthSwitchLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={to} className={className}>
          {children}
        </Link>
      }
    >
      <LinkWithRedirect to={to}>{children}</LinkWithRedirect>
    </Suspense>
  )
}

function LinkWithRedirect({ to, children }: AuthSwitchLinkProps) {
  const redirectTo = useSearchParams().get("redirectTo")
  return (
    <Link href={authHref(to, redirectTo)} className={className}>
      {children}
    </Link>
  )
}
