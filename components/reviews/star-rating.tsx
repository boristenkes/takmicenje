import { StarIcon } from "lucide-react"

import { RATING_MAX, formatRating } from "@/lib/reviews"
import { cn } from "@/lib/utils"

// Prikaz ocene zvezdicama (samo za čitanje). Čitač ekrana dobija "Rated 4.5 out of 5".
export function StarRating({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={`Rated ${formatRating(value)} out of ${RATING_MAX}`}>
      {Array.from({ length: RATING_MAX }, (_, i) => {
        // Popunjenost zvezdice: 1, 0 ili delimično (npr. 0.5 za 4.5).
        const fill = Math.max(0, Math.min(1, value - i))
        return (
          <span key={i} className="relative inline-flex size-4">
            <StarIcon className="size-4 text-muted-foreground/30" aria-hidden />
            {fill > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <StarIcon className="size-4 fill-amber-400 text-amber-400" aria-hidden />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

type RatingSummaryProps = {
  average: number | null
  count: number
  className?: string
}

// "★ 4.8 (12 reviews)" ili "No reviews yet".
export function RatingSummary({ average, count, className }: RatingSummaryProps) {
  if (!average || count === 0) {
    return <span className={cn("text-sm text-muted-foreground", className)}>No reviews yet</span>
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <StarIcon className="size-4 fill-amber-400 text-amber-400" aria-hidden />
      <span className="font-medium">{formatRating(average)}</span>
      <span className="text-muted-foreground">
        ({count} {count === 1 ? "review" : "reviews"})
      </span>
    </span>
  )
}
