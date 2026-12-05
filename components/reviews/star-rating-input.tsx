"use client"

import { StarIcon } from "lucide-react"
import { useId, useState } from "react"

import { RATING_LABELS, RATING_MAX } from "@/lib/reviews"
import { cn } from "@/lib/utils"

type StarRatingInputProps = {
  name: string
  legend: string
  error?: string
}

// Izbor ocene 1–5: radio dugmad prikazana kao zvezdice (strelice na tastaturi menjaju ocenu).
export function StarRatingInput({ name, legend, error }: StarRatingInputProps) {
  const id = useId()
  const [value, setValue] = useState(0)
  const [hover, setHover] = useState(0)
  const shown = hover || value
  const errorId = `${id}-error`

  return (
    <fieldset
      className="grid gap-2"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="mb-2 text-sm leading-none font-medium">{legend}</legend>
      <div className="flex items-center gap-3">
        <div className="flex" onMouseLeave={() => setHover(0)}>
          {Array.from({ length: RATING_MAX }, (_, i) => {
            const star = i + 1
            return (
              <label key={star} className="cursor-pointer p-0.5" onMouseEnter={() => setHover(star)}>
                <input
                  type="radio"
                  name={name}
                  value={star}
                  checked={value === star}
                  onChange={() => setValue(star)}
                  className="peer sr-only"
                />
                <span className="sr-only">
                  {star} {star === 1 ? "star" : "stars"}, {RATING_LABELS[star]}
                </span>
                <StarIcon
                  aria-hidden
                  className={cn(
                    "size-7 rounded-sm transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                    star <= shown ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40",
                  )}
                />
              </label>
            )
          })}
        </div>
        <span className="text-sm text-muted-foreground" aria-hidden>
          {shown ? RATING_LABELS[shown] : ""}
        </span>
      </div>
      {error && (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  )
}
