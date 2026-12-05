import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { GuideApplicationCard } from "@/components/admin/guide-application-card"
import { SiteHeader } from "@/components/landing/site-header"
import { requireAdminPage } from "@/lib/authz"
import { GUIDE_STATUS_LABELS, GUIDE_STATUSES, type GuideStatus } from "@/lib/guides"
import { getGuideApplicationCounts, getGuideApplications } from "@/lib/queries/admin"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } }

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-muted/40">
        <div className="mx-auto grid w-full max-w-4xl gap-8 px-5 py-10 sm:px-8 sm:py-14">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" />}>
            <AdminDashboard searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
    </>
  )
}

async function AdminDashboard({ searchParams }: Pick<PageProps<"/admin">, "searchParams">) {
  await requireAdminPage("/admin")

  const { status: rawStatus } = await searchParams
  const status: GuideStatus = GUIDE_STATUSES.includes(rawStatus as GuideStatus)
    ? (rawStatus as GuideStatus)
    : "pending"

  const [counts, applications] = await Promise.all([
    getGuideApplicationCounts(),
    getGuideApplications(status),
  ])

  return (
    <>
      <header className="grid gap-2">
        <p className="text-sm font-medium text-muted-foreground">Admin</p>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Review guide applications. Only approved guides are visible to travellers.
        </p>
      </header>

      <section className="grid gap-5">
        <h2 className="text-lg font-semibold">Guide applications</h2>
        <nav aria-label="Application status" className="flex flex-wrap gap-2">
          {GUIDE_STATUSES.map((s) => (
            <Link
              key={s}
              href={s === "pending" ? "/admin" : `/admin?status=${s}`}
              aria-current={s === status ? "page" : undefined}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                s === status ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted",
              )}
            >
              {GUIDE_STATUS_LABELS[s]}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular-nums",
                  s === status ? "bg-primary-foreground/20" : "bg-muted",
                )}
              >
                {counts[s]}
              </span>
            </Link>
          ))}
        </nav>

        {applications.length > 0 ? (
          <ul className="grid gap-4">
            {applications.map((a) => (
              <li key={a.id}>
                <GuideApplicationCard application={a} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed bg-card px-6 py-12 text-center text-muted-foreground">
            {status === "pending" ? "No applications waiting for review." : `No ${GUIDE_STATUS_LABELS[status].toLowerCase()} applications.`}
          </p>
        )}
      </section>
    </>
  )
}
