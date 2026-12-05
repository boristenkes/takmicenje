import { cn } from "@/lib/utils"
import { SITE } from "@/lib/site"

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn("text-xl font-bold tracking-tighter", className)}
    >
      {SITE.name}
    </span>
  )
}
