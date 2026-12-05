import { Badge } from "@/components/ui/badge"
import { BOOKING_STATUS_LABELS, type BookingStatus } from "@/lib/bookings"

const VARIANT = { requested: "secondary", accepted: "default", declined: "destructive", cancelled: "outline" } as const

export function BookingStatusBadge({ status, labels = BOOKING_STATUS_LABELS }: { status: BookingStatus; labels?: Record<BookingStatus, string> }) {
  return <Badge variant={VARIANT[status]}>{labels[status]}</Badge>
}
