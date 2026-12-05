import { ArrowLeftIcon, AtSignIcon, MapPinIcon, PlayIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { z } from "zod"

import { GuideAvatar, GuideFact, GuideFacts, GuideTags } from "@/components/guides/guide-details"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { Button } from "@/components/ui/button"
import { getPublicGuideProfile } from "@/lib/queries/guide-profiles"

type Props = PageProps<"/guides/[id]">

// Neispravan id (nije UUID) tretiramo kao nepostojeći profil, bez upita u bazu.
async function loadGuide(params: Props["params"]) {
  const { id } = await params
  return z.uuid().safeParse(id).success ? getPublicGuideProfile(id) : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await loadGuide(params)
  if (!guide) return { title: "Guide not found" }
  return {
    title: `${guide.name} · Riding guide in ${guide.cityName}`,
    description: guide.headline,
  }
}

export default function GuidePage({ params }: Props) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-muted/40">
        <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
          <Suspense fallback={<ProfileSkeleton />}>
            <GuideProfile params={params} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

async function GuideProfile({ params }: Pick<Props, "params">) {
  const guide = await loadGuide(params)
  if (!guide) notFound()

  return (
    <div className="grid gap-8">
      <Link
        href={`/guides?city=${guide.citySlug}`}
        className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Guides in {guide.cityName}
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
        <article className="grid gap-8 rounded-2xl border bg-card p-6 sm:p-8">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <GuideAvatar name={guide.name} image={guide.image} size="xl" />
            <div className="grid gap-1.5">
              <h1 className="text-3xl font-semibold tracking-tight">{guide.name}</h1>
              <p className="flex items-center gap-1.5 text-muted-foreground">
                <MapPinIcon className="size-4 shrink-0" />
                {[guide.cityName, guide.area].filter(Boolean).join(" · ")}
              </p>
            </div>
          </header>

          <div className="grid gap-4">
            <p className="text-xl font-medium text-balance">{guide.headline}</p>
            <GuideTags disciplines={guide.disciplines} levels={guide.levels} />
          </div>

          <section className="grid gap-3">
            <h2 className="font-semibold">About {guide.name.split(" ")[0]} in {guide.cityName}</h2>
            <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{guide.bio}</p>
          </section>
        </article>

        <aside className="grid gap-4">
          <div className="grid gap-5 rounded-2xl border bg-card p-5">
            <GuideFacts languages={guide.languages} minAge={guide.minAge} ridingSince={guide.ridingSince}>
              {guide.instagram && (
                <GuideFact icon={AtSignIcon} label="Instagram">
                  <a
                    href={`https://instagram.com/${guide.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {guide.instagram}
                  </a>
                </GuideFact>
              )}
              {guide.videoUrl && (
                <GuideFact icon={PlayIcon} label="Clip">
                  <a
                    href={guide.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    Watch riding clip
                  </a>
                </GuideFact>
              )}
            </GuideFacts>
            {/* Rezervacije još ne postoje; dugme je tu da se vidi gde ide sledeći korak. */}
            <Button size="lg" disabled>
              Booking opens soon
            </Button>
            <p className="text-xs text-muted-foreground">
              Riders under 18 ride with a parent or guardian present.
            </p>
          </div>

          {guide.otherCities.length > 0 && (
            <div className="grid gap-2 rounded-2xl border bg-card p-5">
              <h2 className="text-sm font-medium">Also guides in</h2>
              <ul className="flex flex-wrap gap-2">
                {guide.otherCities.map((c) => (
                  <li key={c.id}>
                    <Button variant="outline" size="sm" nativeButton={false} render={<Link href={`/guides/${c.id}`} />}>
                      {c.cityName}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

function ProfileSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]" aria-hidden>
      <div className="h-96 animate-pulse rounded-2xl bg-muted" />
      <div className="h-64 animate-pulse rounded-2xl bg-muted" />
    </div>
  )
}
