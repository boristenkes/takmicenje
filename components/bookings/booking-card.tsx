import { BackpackIcon, CalendarIcon, ClockIcon, MapPinIcon, UsersIcon } from "lucide-react"
import Link from "next/link"

import { BookingStatusBadge } from "@/components/bookings/booking-status-badge"
import { GuideAvatar } from "@/components/guides/guide-details"
import { OWN_GEAR, TIME_SLOT_LABELS, type BookingStatus, type TimeSlot } from "@/lib/bookings"
import { formatDay } from "@/lib/dates"

type BookingCardProps = {
  booking: {
    date: string
    timeSlot: TimeSlot
    participants: number
    youngestAge: number
    message: string
    status: BookingStatus
    guideResponse: string | null
    hasOwnGear: boolean
    cityName: string
  }
  /** Druga strana: vodič (za turistu) ili turista (za vodiča). */
  person: { name: string; image: string | null; label: string; href?: string }
  messageLabel: string
  responseLabel: string
  statusLabels?: Record<BookingStatus, string>
  /** Dodatni sadržaj ispod poruka (kontakt, recenzija...). */
  children?: React.ReactNode
  actions?: React.ReactNode
}

// Kartica jednog zahteva, zajednička za "My bookings" i "Guide requests".
export function BookingCard({
  booking,
  person,
  messageLabel,
  responseLabel,
  statusLabels,
  children,
  actions,
}: BookingCardProps) {
  const riders = `${booking.participants} ${booking.participants === 1 ? "rider" : "riders"} · youngest ${booking.youngestAge}`

  return (
    <article className="grid gap-5 rounded-2xl border bg-card p-5 sm:p-6">
      <header className="flex flex-wrap items-center gap-4">
        <GuideAvatar name={person.name} image={person.image} />
        <div className="grid flex-1 gap-0.5">
          <p className="text-xs text-muted-foreground">{person.label}</p>
          {person.href ? (
            <Link href={person.href} className="font-semibold underline-offset-4 hover:underline">
              {person.name}
            </Link>
          ) : (
            <p className="font-semibold">{person.name}</p>
          )}
        </div>
        <BookingStatusBadge status={booking.status} labels={statusLabels} />
      </header>

      <dl className="grid gap-2 text-sm sm:grid-cols-2">
        <Detail icon={CalendarIcon} label="Date">{formatDay(booking.date)}</Detail>
        <Detail icon={ClockIcon} label="Time">{TIME_SLOT_LABELS[booking.timeSlot]}</Detail>
        <Detail icon={MapPinIcon} label="City">{booking.cityName}</Detail>
        <Detail icon={UsersIcon} label="Group">{riders}</Detail>
        <Detail icon={BackpackIcon} label="Gear">{booking.hasOwnGear ? OWN_GEAR.yes : OWN_GEAR.no}</Detail>
      </dl>

      <div className="grid gap-1">
        <p className="text-xs font-medium text-muted-foreground">{messageLabel}</p>
        <p className="text-sm whitespace-pre-line">{booking.message}</p>
      </div>

      {booking.guideResponse && (
        <div className="grid gap-1 rounded-xl bg-muted/60 p-3">
          <p className="text-xs font-medium text-muted-foreground">{responseLabel}</p>
          <p className="text-sm whitespace-pre-line">{booking.guideResponse}</p>
        </div>
      )}

      {children}
      {actions}
    </article>
  )
}

function Detail({ icon: Icon, label, children }: { icon: React.ElementType; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <dt className="sr-only">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
