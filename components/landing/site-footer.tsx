import Link from "next/link"

import { Logo } from "@/components/logo"
import { Separator } from "@/components/ui/separator"
import { getCities } from "@/lib/queries/cities"
import { SITE } from "@/lib/site"

export async function SiteFooter() {
  const cities = await getCities()

  return (
    <footer className="border-t">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-2 text-sm text-muted-foreground">{SITE.tagline}</p>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium">Cities</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-muted-foreground">
              {cities.map((c) => (
                <li key={c.id}>
                  <Link href={`/guides?city=${c.slug}`} className="hover:text-foreground">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {SITE.name}</p>
          <Link href="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
