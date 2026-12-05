import type { Metadata } from "next"
import Link from "next/link"

import { BookingCard } from "@/components/bookings/booking-card"
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button"
import { ReviewForm } from "@/components/reviews/review-form"
import { StarRating } from "@/components/reviews/star-rating"
import { EmptyState, PageIntro, PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { requireSessionPage } from "@/lib/authz"
import { canTouristCancel, canTouristReview, } from "@/lib/bookings"
import type { TouristBooking } from "@/lib/queries/bookings"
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
                actions={canTouristCancel(b.status, b.tourPassed) && <CancelBookingButton bookingId={b.id} />}
              >
                <BookingReview booking={b} />
              </BookingCard>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

// Recenzija posle ture: forma, već ostavljena recenzija ili napomena da sledi posle ture.
function BookingReview({ booking: b }: { booking: TouristBooking }) {
  const guideFirstName = b.guideName.split(" ")[0]

  if (b.reviewRating !== null) {
    return (
      <div className="grid gap-1 rounded-xl border p-3">
        <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          Your review <StarRating value={b.reviewRating} />
        </p>
        <p className="text-sm whitespace-pre-line">{b.reviewComment}</p>
      </div>
    )
  }
  if (canTouristReview(b.status, b.tourPassed)) {
    return <ReviewForm bookingId={b.id} guideFirstName={guideFirstName} />
  }
  if (b.status === "accepted") {
    return <p className="text-xs text-muted-foreground">You can review {guideFirstName} after the tour.</p>
  }
  return null
}
