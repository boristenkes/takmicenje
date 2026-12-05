import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { Suspense } from "react"

import { GuideApplicationForm } from "@/components/guides/guide-application-form"
import { MyGuideCities } from "@/components/guides/my-guide-cities"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { getCities } from "@/lib/queries/cities"
import { getGuideProfilesForUser } from "@/lib/queries/guide-profiles"
import { authHref } from "@/lib/redirect"
import { getSession } from "@/lib/session"

export const metadata: Metadata = { title: "Become a guide" }

export default function BecomeAGuidePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-muted/40">
        <div className="mx-auto grid w-full max-w-2xl gap-8 px-5 py-12 sm:px-8 sm:py-16">
          <header className="grid gap-3">
            <p className="text-sm font-medium text-muted-foreground">For local riders</p>
            <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Become a guide in your city
            </h1>
            <p className="text-muted-foreground sm:text-lg">
              Tell travellers why riding with you is worth it. After our team approves your
              application, your profile shows up when someone searches for guides in that city.
            </p>
          </header>

          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" />}>
            <GuideApplication />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

async function GuideApplication() {
  const session = await getSession()
  if (!session) redirect(authHref("/login", "/become-a-guide"))

  const [cities, profiles] = await Promise.all([
    getCities(),
    getGuideProfilesForUser(session.user.id),
  ])

  const taken = new Set(profiles.map((p) => p.cityId))
  const available = cities.filter((c) => !taken.has(c.id))

  return (
    <>
      <MyGuideCities profiles={profiles} />
      {available.length > 0 ? (
        <GuideApplicationForm cities={available} />
      ) : (
        <p className="rounded-2xl border bg-card p-6 text-muted-foreground">
          You&apos;re already a guide in every city we currently support. More cities are coming soon.
        </p>
      )}
    </>
  )
}
