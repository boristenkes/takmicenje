import { AtSignIcon, ExternalLinkIcon, MailIcon, MapPinIcon, PlayIcon } from "lucide-react"
import Link from "next/link"

import { GuideReviewActions } from "@/components/admin/guide-review-actions"
import { GuideAvatar, GuideFact, GuideFacts, GuideTags } from "@/components/guides/guide-details"
import { GuideStatusBadge } from "@/components/guides/guide-status-badge"
import type { GuideApplication } from "@/lib/queries/admin"
import { formatDate } from "@/lib/utils"

// Prijava za vodiča kako je vidi admin: svi podaci, kontakt podnosioca i odluka.
export function GuideApplicationCard({ application: a }: { application: GuideApplication }) {
  return (
    <article className="grid gap-5 rounded-2xl border bg-card p-5 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <GuideAvatar name={a.applicantName} image={null} />
          <div className="grid gap-0.5">
            <h3 className="font-semibold">{a.applicantName}</h3>
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <MailIcon className="size-3.5" />
              {a.applicantEmail}
            </p>
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPinIcon className="size-3.5" />
              {[a.cityName, a.area].filter(Boolean).join(" · ")}
            </p>
          </div>
        </div>
        <div className="grid justify-items-end gap-1 text-xs text-muted-foreground">
          <GuideStatusBadge status={a.status} />
          <span>Applied {formatDate(a.createdAt)}</span>
          {a.reviewedAt && <span>Reviewed {formatDate(a.reviewedAt)}</span>}
        </div>
      </header>

      <div className="grid gap-2">
        <p className="font-medium">{a.headline}</p>
        <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">{a.bio}</p>
      </div>

      <GuideTags disciplines={a.disciplines} levels={a.levels} />

      <GuideFacts languages={a.languages} minAge={a.minAge} ridingSince={a.ridingSince}>
        {a.instagram && (
          <GuideFact icon={AtSignIcon} label="Instagram">
            <a
              href={`https://instagram.com/${a.instagram}`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-foreground underline-offset-4 hover:underline"
            >
              {a.instagram}
            </a>
          </GuideFact>
        )}
        {a.videoUrl && (
          <GuideFact icon={PlayIcon} label="Clip">
            <a
              href={a.videoUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="break-all text-foreground underline-offset-4 hover:underline"
            >
              {a.videoUrl}
            </a>
          </GuideFact>
        )}
        {a.status === "approved" && (
          <GuideFact icon={ExternalLinkIcon} label="Public profile">
            <Link href={`/guides/${a.id}`} className="text-foreground underline-offset-4 hover:underline">
              View public profile
            </Link>
          </GuideFact>
        )}
      </GuideFacts>

      {a.status === "rejected" && a.reviewNote && (
        <p className="rounded-lg bg-muted px-3 py-2 text-sm">
          <span className="font-medium">Note to applicant:</span> {a.reviewNote}
        </p>
      )}

      <div className="border-t pt-4">
        <GuideReviewActions profileId={a.id} status={a.status} />
      </div>
    </article>
  )
}
