import { CheckIcon } from "lucide-react"

import { fieldDescribedBy } from "@/components/field"
import { cn } from "@/lib/utils"

type ChoiceChipsProps = {
  legend: string
  name: string
  options: readonly { value: string; label: string }[]
  defaultValue?: readonly string[]
  hint?: React.ReactNode
  error?: string
  className?: string
}

// Grupa checkbox-ova prikazana kao "čipovi"; šalje sve izabrane vrednosti pod istim imenom.
export function ChoiceChips({
  legend,
  name,
  options,
  defaultValue = [],
  hint,
  error,
  className,
}: ChoiceChipsProps) {
  const describedBy = fieldDescribedBy(name, { hint, error })

  return (
    <fieldset
      className={cn("grid gap-2", className)}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
    >
      <legend className="mb-2 text-sm leading-none font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer">
            <input
              type="checkbox"
              name={name}
              value={option.value}
              defaultChecked={defaultValue.includes(option.value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors select-none",
                "peer-not-checked:hover:bg-muted peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                "peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground",
                "[&>svg]:hidden peer-checked:[&>svg]:block",
                error && "peer-not-checked:border-destructive/60",
              )}
            >
              <CheckIcon className="size-3.5" />
              {option.label}
            </span>
          </label>
        ))}
      </div>
      {hint && !error && (
        <p id={`${name}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  )
}
