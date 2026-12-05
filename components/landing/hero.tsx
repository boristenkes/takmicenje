import { ShieldCheckIcon, StarIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { SearchForm } from "@/components/landing/search-form"
import { getCities } from "@/lib/queries/cities"

function GuidePreview() {
  return (
    <div className="w-full max-w-sm rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar className="size-12">
          <AvatarFallback>MR</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-medium">Marc R.</p>
          <p className="text-sm text-muted-foreground">Barcelona · EN, ES, CA</p>
        </div>
        <Badge variant="secondary" className="ml-auto gap-1">
          <ShieldCheckIcon className="size-3" /> Verified
        </Badge>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {["Inline skates", "Kids 6–14", "Beginner"].map((t) => (
          <Badge key={t} variant="outline">
            {t}
          </Badge>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t pt-4 text-sm">
        <span className="flex items-center gap-1 font-medium">
          <StarIcon className="size-4 fill-current" /> 4.9
          <span className="font-normal text-muted-foreground">(32 reviews)</span>
        </span>
        <span className="text-muted-foreground">
          from <span className="font-semibold text-foreground">€55</span>
        </span>
      </div>
    </div>
  )
}

export async function Hero() {
  const cities = await getCities()

  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <Badge variant="outline" className="mb-6">
            Skate · BMX · Scooter · Inline
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            See the city through a local rider’s eyes.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
            Book a verified local guide for you or your kids. They show you the
            spots, the scene and the safe places to ride — and gear is ready
            when you arrive.
          </p>
        </div>
        <div className="hidden justify-end lg:flex">
          <GuidePreview />
        </div>
        <div className="lg:col-span-2">
          <SearchForm cities={cities} />
        </div>
      </div>
    </section>
  )
}
