"use client"

import { CalendarIcon, MapPinIcon, SearchIcon, ZapIcon } from "lucide-react"
import Form from "next/form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DISCIPLINES } from "@/lib/guides"

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </span>
      {children}
    </div>
  )
}

type SearchFormProps = { cities: { slug: string; name: string }[] }

const DISCIPLINE_ITEMS = [{ value: null, label: "Any discipline" }, ...DISCIPLINES]

// Pretraga sa početne strane; vodi na /guides sa parametrima iz forme.
// Datum se za sada samo prosleđuje: dostupnost vodiča po terminima još ne postoji.
export function SearchForm({ cities }: SearchFormProps) {
  const cityItems = cities.map((c) => ({ value: c.slug, label: c.name }))

  return (
    <Form
      action="/guides"
      className="grid gap-4 rounded-2xl border bg-card p-4 shadow-sm sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
    >
      <Field label="City" icon={MapPinIcon}>
        <Select name="city" defaultValue={cityItems[0]?.value ?? null} items={cityItems}>
          <SelectTrigger className="w-full" aria-label="City">
            <SelectValue placeholder="Choose a city" />
          </SelectTrigger>
          <SelectContent>
            {cityItems.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Date" icon={CalendarIcon}>
        <Input type="date" name="date" aria-label="Date" className="w-full" />
      </Field>

      <Field label="Discipline" icon={ZapIcon}>
        <Select name="discipline" defaultValue={null} items={DISCIPLINE_ITEMS}>
          <SelectTrigger className="w-full" aria-label="Discipline">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DISCIPLINE_ITEMS.map((d) => (
              <SelectItem key={d.value ?? "any"} value={d.value}>
                {d.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Button type="submit" size="lg" className="h-9 w-full sm:col-span-2 lg:col-span-1 lg:w-auto">
        <SearchIcon />
        Find a guide
      </Button>
    </Form>
  )
}
