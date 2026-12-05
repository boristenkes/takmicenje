import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type FieldProps = {
  label: React.ReactNode
  htmlFor: string
  hint?: React.ReactNode
  error?: string
  className?: string
  children: React.ReactNode
}

// Okvir polja forme: labela, kontrola, opis i greška. Kontrola treba da poveže
// `aria-describedby` sa `fieldDescriptionIds(htmlFor, ...)`.
export function Field({ label, htmlFor, hint, error, className, children }: FieldProps) {
  const ids = fieldIds(htmlFor)
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && !error && (
        <p id={ids.hint} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={ids.error} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function fieldIds(id: string) {
  return { hint: `${id}-hint`, error: `${id}-error` }
}

// Vrednost za aria-describedby kontrole u okviru <Field>.
export function fieldDescribedBy(id: string, { hint, error }: { hint?: unknown; error?: unknown }) {
  const ids = fieldIds(id)
  if (error) return ids.error
  return hint ? ids.hint : undefined
}
