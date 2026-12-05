import { Field, fieldDescribedBy } from "@/components/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type FormFieldProps = React.ComponentProps<typeof Input> & {
  label: string
  name: string
  hint?: React.ReactNode
  error?: string
  /** Element unutar inputa, uz desnu ivicu (npr. dugme za prikaz lozinke). */
  endAdornment?: React.ReactNode
}

// Labela + input (+ opis ili greška ispod). `id` se izvodi iz `name` ako nije zadat.
export function FormField({
  label,
  name,
  id,
  hint,
  error,
  endAdornment,
  className,
  ...props
}: FormFieldProps) {
  const inputId = id ?? name

  return (
    <Field label={label} htmlFor={inputId} hint={hint} error={error} className={className}>
      <div className="relative">
        <Input
          id={inputId}
          name={name}
          aria-describedby={fieldDescribedBy(inputId, { hint, error })}
          aria-invalid={error ? true : undefined}
          className={cn("h-10", endAdornment && "pr-10")}
          {...props}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-1 flex items-center">{endAdornment}</div>
        )}
      </div>
    </Field>
  )
}
