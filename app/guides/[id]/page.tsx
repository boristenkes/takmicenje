import { ArrowLeftIcon, AtSignIcon, MapPinIcon, PlayIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { z } from "zod"

import { BookingRequestForm } from "@/components/bookings/booking-request-form"
import { GuideAvatar, GuideFact, GuideFacts, GuideTags } from "@/components/guides/guide-details"
import { ReviewList } from "@/components/reviews/review-list"
import { RatingSummary } from "@/components/reviews/star-rating"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { Button } from "@/components/ui/button"
import { BOOKING_LIMITS } from "@/lib/bookings"
import { addDays, todayInTimeZone } from "@/lib/dates"
import { getPublicGuideProfile, isGuideProfileOwner } from "@/lib/queries/guide-profiles"
import { getGuideReviews } from "@/lib/queries/reviews"
import { authHref } from "@/lib/redirect"
import { getSession } from "@/lib/session"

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
  const reviews = await getGuideReviews(guide.id)
  const firstName = guide.name.split(" ")[0]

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
              <a href="#reviews" className="w-fit">
                <RatingSummary average={guide.ratingAverage} count={guide.ratingCount} />
              </a>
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

          <section id="reviews" className="grid scroll-mt-24 gap-4 border-t pt-8" aria-labelledby="reviews-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="reviews-heading" className="font-semibold">
                Reviews
              </h2>
              <RatingSummary average={guide.ratingAverage} count={guide.ratingCount} />
            </div>
            {reviews.length > 0 ? (
              <ReviewList reviews={reviews} />
            ) : (
              <p className="text-sm text-muted-foreground">
                No reviews yet. Travellers can review {firstName} after a tour.
              </p>
            )}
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
          </div>

          <section className="grid gap-4 rounded-2xl border bg-card p-5" aria-labelledby="book-heading">
            <h2 id="book-heading" className="font-semibold">
              Ride with {guide.name.split(" ")[0]}
            </h2>
            <Suspense fallback={<div className="h-80 animate-pulse rounded-xl bg-muted" aria-hidden />}>
              <BookingRequestSection
                guideProfileId={guide.id}
                guideFirstName={guide.name.split(" ")[0]}
                minAge={guide.minAge}
                timezone={guide.cityTimezone}
              />
            </Suspense>
          </section>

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

type BookingRequestSectionProps = {
  guideProfileId: string
  guideFirstName: string
  minAge: number
  timezone: string
}

// Sesija se čita ovde (unutar Suspense), da ostatak profila ostane keširan.
async function BookingRequestSection({ guideProfileId, guideFirstName, minAge, timezone }: BookingRequestSectionProps) {
  const session = await getSession()

  if (!session) {
    return (
      <>
        <p className="text-sm text-muted-foreground">
          Log in to send {guideFirstName} a request with your date and group.
        </p>
        <Button size="lg" nativeButton={false} render={<Link href={authHref("/login", `/guides/${guideProfileId}`)} />}>
          Log in to request
        </Button>
      </>
    )
  }

  if (await isGuideProfileOwner(guideProfileId, session.user.id)) {
    return (
      <p className="text-sm text-muted-foreground">
        This is your guide profile. Requests from tourists show up in{" "}
        <Link href="/guide-requests" className="text-foreground underline underline-offset-4">
          Guide requests
        </Link>
        .
      </p>
    )
  }

  const today = todayInTimeZone(timezone)
  return (
    <BookingRequestForm
      guideProfileId={guideProfileId}
      guideFirstName={guideFirstName}
      minAge={minAge}
      minDate={today}
      maxDate={addDays(today, BOOKING_LIMITS.maxDaysAhead)}
    />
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
