import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type FormFieldProps = React.ComponentProps<typeof Input> & {
  label: string
  name: string
  hint?: string
  /** Element unutar inputa, uz desnu ivicu (npr. dugme za prikaz lozinke). */
  endAdornment?: React.ReactNode
}

// Labela + input (+ opcioni opis ispod). `id` se izvodi iz `name` ako nije zadat.
export function FormField({
  label,
  name,
  id,
  hint,
  endAdornment,
  className,
  ...props
}: FormFieldProps) {
  const inputId = id ?? name
  const hintId = hint ? `${inputId}-hint` : undefined

  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <div className="relative">
        <Input
          id={inputId}
          name={name}
          aria-describedby={hintId}
          className={cn("h-10", endAdornment && "pr-10")}
          {...props}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-1 flex items-center">{endAdornment}</div>
        )}
      </div>
      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  )
}
