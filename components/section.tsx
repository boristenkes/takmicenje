import { cn } from "@/lib/utils"

type SectionProps = React.ComponentProps<"section"> & {
  eyebrow?: string
  title?: string
  description?: string
  align?: "left" | "center"
}

export function Section({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-20 sm:py-28", className)} {...props}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {(eyebrow || title || description) && (
          <div
            className={cn(
              "mb-12 max-w-2xl",
              align === "center" && "mx-auto text-center"
            )}
          >
            {eyebrow && (
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
