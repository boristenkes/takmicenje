import type { Metadata } from "next"
import Link from "next/link"

import { BookingCard } from "@/components/bookings/booking-card"
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button"
import { EmptyState, PageIntro, PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { requireSessionPage } from "@/lib/authz"
import { canTouristCancel } from "@/lib/bookings"
import { getTouristBookings } from "@/lib/queries/bookings"

export const metadata: Metadata = { title: "My bookings", robots: { index: false } }

export default function BookingsPage() {
  return (
    <PageShell>
      <TouristBookings />
    </PageShell>
  )
}

async function TouristBookings() {
  const session = await requireSessionPage("/bookings")
  const bookings = await getTouristBookings(session.user.id)

  return (
    <>
      <PageIntro title="My bookings">Requests you&apos;ve sent to local guides and their answers.</PageIntro>
      {bookings.length === 0 ? (
        <EmptyState>
          <p>You haven&apos;t chosen a guide yet.</p>
          <Button nativeButton={false} render={<Link href="/guides" />}>
            Find a guide
          </Button>
        </EmptyState>
      ) : (
        <ul className="grid gap-4">
          {bookings.map((b) => (
            <li key={b.id}>
              <BookingCard
                booking={b}
                person={{ name: b.guideName, image: b.guideImage, label: "Your guide", href: `/guides/${b.guideProfileId}` }}
                messageLabel="Your message"
                responseLabel={`From ${b.guideName.split(" ")[0]}`}
                actions={canTouristCancel(b.status) && <CancelBookingButton bookingId={b.id} />}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
