import { Field, fieldDescribedBy } from "@/components/field"
import { Textarea } from "@/components/ui/textarea"

type TextareaFieldProps = React.ComponentProps<typeof Textarea> & {
  label: string
  name: string
  hint?: React.ReactNode
  error?: string
}

export function TextareaField({ label, name, id, hint, error, className, ...props }: TextareaFieldProps) {
  const inputId = id ?? name
  return (
    <Field label={label} htmlFor={inputId} hint={hint} error={error} className={className}>
      <Textarea
        id={inputId}
        name={name}
        aria-describedby={fieldDescribedBy(inputId, { hint, error })}
        aria-invalid={error ? true : undefined}
        {...props}
      />
    </Field>
  )
}
