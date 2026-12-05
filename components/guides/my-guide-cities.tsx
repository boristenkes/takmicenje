import Link from "next/link"

import { GuideStatusBadge } from "@/components/guides/guide-status-badge"
import type { GuideStatus } from "@/lib/guides"

type MyGuideCitiesProps = {
  profiles: {
    id: string
    cityName: string
    headline: string
    status: GuideStatus
    reviewNote: string | null
  }[]
}

const STATUS_HINT: Record<GuideStatus, string> = {
  pending: "Waiting for review — not visible to travellers yet.",
  approved: "Live — travellers can find you.",
  rejected: "Not approved.",
}

// Prijave korisnika za vodiča po gradovima, sa statusom pregleda.
export function MyGuideCities({ profiles }: MyGuideCitiesProps) {
  if (profiles.length === 0) return null

  return (
    <section className="grid gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">Your guide applications</h2>
      <ul className="grid gap-2">
        {profiles.map((p) => (
          <li key={p.id} className="grid gap-2 rounded-xl border bg-card px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium">
                  {p.status === "approved" ? (
                    <Link href={`/guides/${p.id}`} className="underline-offset-4 hover:underline">
                      {p.cityName}
                    </Link>
                  ) : (
                    p.cityName
                  )}
                </p>
                <p className="truncate text-sm text-muted-foreground">{p.headline}</p>
              </div>
              <GuideStatusBadge status={p.status} />
            </div>
            <p className="text-xs text-muted-foreground">
              {STATUS_HINT[p.status]}
              {p.status === "rejected" && p.reviewNote && <> Reviewer note: {p.reviewNote}</>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
