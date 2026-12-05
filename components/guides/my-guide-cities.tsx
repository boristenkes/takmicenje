import { Badge } from "@/components/ui/badge"

type MyGuideCitiesProps = {
  profiles: { id: string; cityName: string; headline: string; status: "pending" | "approved" | "rejected" }[]
}

const STATUS_LABEL = { approved: "Live", pending: "In review", rejected: "Not approved" } as const

// Gradovi u kojima je korisnik već vodič.
export function MyGuideCities({ profiles }: MyGuideCitiesProps) {
  if (profiles.length === 0) return null

  return (
    <section className="grid gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">You guide in</h2>
      <ul className="grid gap-2">
        {profiles.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-4 rounded-xl border bg-card px-4 py-3">
            <div className="min-w-0">
              <p className="font-medium">{p.cityName}</p>
              <p className="truncate text-sm text-muted-foreground">{p.headline}</p>
            </div>
            <Badge variant={p.status === "approved" ? "default" : "secondary"}>{STATUS_LABEL[p.status]}</Badge>
          </li>
        ))}
      </ul>
    </section>
  )
}
