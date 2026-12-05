import { cn } from "@/lib/utils"

type CheckboxFieldProps = Omit<React.ComponentProps<"input">, "type"> & {
  label: React.ReactNode
  name: string
  description?: React.ReactNode
}

// Checkbox sa labelom i opisom ispod; cela kartica je klikabilna.
export function CheckboxField({ label, name, id, description, className, ...props }: CheckboxFieldProps) {
  const inputId = id ?? name
  const descriptionId = description ? `${inputId}-description` : undefined

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/60 has-checked:border-primary/60 has-checked:bg-primary/5",
        className,
      )}
    >
      <input
        id={inputId}
        name={name}
        type="checkbox"
        aria-describedby={descriptionId}
        className="mt-0.5 size-4 shrink-0 accent-primary"
        {...props}
      />
      <span className="grid gap-1">
        <span className="text-sm leading-none font-medium">{label}</span>
        {description && (
          <span id={descriptionId} className="text-xs text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}
