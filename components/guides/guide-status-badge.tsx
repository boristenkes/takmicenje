import { Badge } from "@/components/ui/badge"
import { GUIDE_STATUS_LABELS, type GuideStatus } from "@/lib/guides"

const VARIANT = { approved: "default", pending: "secondary", rejected: "destructive" } as const

export function GuideStatusBadge({ status }: { status: GuideStatus }) {
  return <Badge variant={VARIANT[status]}>{GUIDE_STATUS_LABELS[status]}</Badge>
}
