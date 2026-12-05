"use client"

import { SearchIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DISCIPLINES, GUIDE_LIMITS, LANGUAGES, SKILL_LEVELS } from "@/lib/guides"
import type { GuideSearchFilters as Filters } from "@/lib/validations/guide-search"

type GuideSearchFiltersProps = {
  cities: { slug: string; name: string }[]
  filters: Filters
}

// Filteri pretrage. Prazna polja se izostavljaju iz URL-a (/guides?city=barcelona&level=beginner).
export function GuideSearchFilters({ cities, filters }: GuideSearchFiltersProps) {
  const router = useRouter()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (typeof value === "string" && value.trim() !== "") params.set(key, value.trim())
    }
    router.push(`/guides?${params}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border bg-card p-4 shadow-sm sm:grid-cols-2 sm:p-5 lg:grid-cols-[1.2fr_1fr_1fr_1fr_0.8fr_auto] lg:items-end"
    >
      <FilterSelect
        label="City"
        name="city"
        defaultValue={filters.city ?? null}
        options={cities.map((c) => ({ value: c.slug, label: c.name }))}
        anyLabel="All cities"
      />
      <FilterSelect
        label="Discipline"
        name="discipline"
        defaultValue={filters.discipline ?? null}
        options={DISCIPLINES}
        anyLabel="Any discipline"
      />
      <FilterSelect
        label="Level"
        name="level"
        defaultValue={filters.level ?? null}
        options={SKILL_LEVELS}
        anyLabel="Any level"
      />
      <FilterSelect
        label="Language"
        name="language"
        defaultValue={filters.language ?? null}
        options={LANGUAGES}
        anyLabel="Any language"
      />
      <div className="grid gap-1.5">
        <Label htmlFor="filter-age" className="text-xs text-muted-foreground">
          Youngest rider&apos;s age
        </Label>
        <Input
          id="filter-age"
          name="age"
          type="number"
          inputMode="numeric"
          min={GUIDE_LIMITS.minAge.min}
          max={120}
          placeholder="Any"
          defaultValue={filters.age}
          className="h-9"
        />
      </div>
      <Button type="submit" size="lg" className="h-9 sm:col-span-2 lg:col-span-1">
        <SearchIcon />
        Search
      </Button>
    </form>
  )
}

type FilterSelectProps = {
  label: string
  name: string
  defaultValue: string | null
  options: readonly { value: string; label: string }[]
  /** Opcija "bilo koji" (bez filtera). */
  anyLabel: string
}

function FilterSelect({ label, name, defaultValue, options, anyLabel }: FilterSelectProps) {
  const id = `filter-${name}`
  const items = [{ value: null, label: anyLabel }, ...options]

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </Label>
      <Select name={name} defaultValue={defaultValue} items={items}>
        <SelectTrigger id={id} className="h-9 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((o) => (
            <SelectItem key={o.value ?? "any"} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
