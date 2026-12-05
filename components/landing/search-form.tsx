"use client"

import { CalendarIcon, MapPinIcon, SearchIcon, ZapIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CITIES, DISCIPLINES } from "@/lib/site"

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

export function SearchForm() {
  return (
    <form
      action="/search"
      method="get"
      className="grid gap-4 rounded-2xl border bg-card p-4 shadow-sm sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
    >
      <Field label="City" icon={MapPinIcon}>
        <Select name="city" defaultValue={CITIES[0]}>
          <SelectTrigger className="w-full" aria-label="City">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CITIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Date" icon={CalendarIcon}>
        <Input type="date" name="date" aria-label="Date" className="w-full" />
      </Field>

      <Field label="Discipline" icon={ZapIcon}>
        <Select name="discipline" defaultValue={DISCIPLINES[0]}>
          <SelectTrigger className="w-full" aria-label="Discipline">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DISCIPLINES.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Button type="submit" size="lg" className="h-9 w-full sm:col-span-2 lg:col-span-1 lg:w-auto">
        <SearchIcon />
        Find a guide
      </Button>
    </form>
  )
}
