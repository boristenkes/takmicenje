import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { GuideCard } from "@/components/guides/guide-card"
import { GuideSearchFilters } from "@/components/guides/guide-search-filters"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { Button } from "@/components/ui/button"
import { getCities } from "@/lib/queries/cities"
import { searchGuides } from "@/lib/queries/guide-search"
import { parseGuideSearch } from "@/lib/validations/guide-search"

export const metadata: Metadata = { title: "Find a guide" }

export default function GuidesPage({ searchParams }: PageProps<"/guides">) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-muted/40">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14">
          <Suspense fallback={<ResultsSkeleton />}>
            <GuideSearch searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

async function GuideSearch({ searchParams }: Pick<PageProps<"/guides">, "searchParams">) {
  const { city: citySlug, ...filters } = parseGuideSearch(await searchParams)
  const cities = await getCities()
  const city = cities.find((c) => c.slug === citySlug)

  // Bez (postojećeg) grada prikazujemo vodiče iz svih gradova.
  const guides = await searchGuides({ cityId: city?.id, ...filters })
  const hasFilters = Object.values(filters).some((v) => v !== undefined)
  const place = city ? `in ${city.name}` : "in all cities"

  return (
    <>
      <PageHeading
        title={city ? `Riding guides in ${city.name}` : "All riding guides"}
        subtitle={
          guides.length === 0
            ? "No guides match your search yet."
            : guides.length === 1
              ? `1 local guide ${hasFilters ? "matches your search" : city ? "rides here" : "on the platform"}.`
              : `${guides.length} local guides ${hasFilters ? "match your search" : city ? "ride here" : "on the platform"}.`
        }
      />
      <GuideSearchFilters cities={cities} filters={{ city: city?.slug, ...filters }} />
      {guides.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.id} className="flex">
              <GuideCard guide={guide} showCity={!city} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid justify-items-center gap-4 rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
          <p className="max-w-md text-muted-foreground">
            {hasFilters
              ? `No guides ${place} match these filters. Try removing some of them.`
              : `There are no guides ${place} yet. Do you ride there?`}
          </p>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={hasFilters ? (city ? `/guides?city=${city.slug}` : "/guides") : "/become-a-guide"} />}
          >
            {hasFilters ? "Clear filters" : "Become a guide"}
          </Button>
        </div>
      )}
    </>
  )
}

function PageHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="grid gap-2">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="text-muted-foreground">{subtitle}</p>
    </header>
  )
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-8" aria-hidden>
      <div className="h-16 w-80 animate-pulse rounded-xl bg-muted" />
      <div className="h-20 animate-pulse rounded-2xl bg-muted" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-72 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  )
}
