import { MapPinIcon, PlayIcon } from "lucide-react"
import Link from "next/link"

import { GuideAvatar, GuideFact, GuideFacts, GuideTags } from "@/components/guides/guide-details"
import { RatingSummary } from "@/components/reviews/star-rating"
import type { GuideSearchResult } from "@/lib/queries/guide-search"

type GuideCardProps = {
  guide: GuideSearchResult
  /** Prikaz grada (kad se lista vodiči iz svih gradova). */
  showCity?: boolean
}

// Kartica vodiča u rezultatima pretrage. Cela kartica vodi na profil (link preko
// imena je rastegnut preko kartice), a link do klipa ostaje zaseban.
export function GuideCard({ guide, showCity = false }: GuideCardProps) {
  const place = [showCity ? guide.cityName : null, guide.area].filter(Boolean).join(" · ")

  return (
    <article className="relative flex w-full flex-col gap-4 rounded-2xl border bg-card p-5 transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md">
      <header className="flex items-start gap-3">
        <GuideAvatar name={guide.name} image={guide.image} />
        <div className="min-w-0">
          <h3 className="font-semibold">
            <Link href={`/guides/${guide.id}`} className="outline-none after:absolute after:inset-0 after:rounded-2xl">
              {guide.name}
            </Link>
          </h3>
          {place && (
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPinIcon className="size-3.5 shrink-0" />
              <span className="truncate">{place}</span>
            </p>
          )}
          <RatingSummary average={guide.ratingAverage} count={guide.ratingCount} className="mt-1" />
        </div>
      </header>

      <div className="grid gap-2">
        <p className="font-medium text-balance">{guide.headline}</p>
        <p className="line-clamp-3 text-sm text-muted-foreground">{guide.bio}</p>
      </div>

      <GuideTags disciplines={guide.disciplines} levels={guide.levels} />

      <GuideFacts
        languages={guide.languages}
        minAge={guide.minAge}
        ridingSince={guide.ridingSince}
        className="mt-auto border-t pt-4"
      >
        {guide.videoUrl && (
          <GuideFact icon={PlayIcon} label="Clip">
            <a
              href={guide.videoUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="relative z-10 text-foreground underline-offset-4 hover:underline"
            >
              Watch riding clip
            </a>
          </GuideFact>
        )}
      </GuideFacts>
    </article>
  )
}
