import { PhoneIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { BookingCard } from "@/components/bookings/booking-card"
import { BookingResponseActions } from "@/components/bookings/booking-response-actions"
import { EmptyState, PageIntro, PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { requireSessionPage } from "@/lib/authz"
import { BOOKING_STATUS_LABELS, canGuideRespond } from "@/lib/bookings"
import { phoneHref } from "@/lib/phone"
import { getGuideRequests, hasGuideProfile, type GuideRequest } from "@/lib/queries/bookings"

export const metadata: Metadata = { title: "Guide requests", robots: { index: false } }

// Iz ugla vodiča "requested" znači da zahtev čeka njegov odgovor.
const GUIDE_STATUS_LABELS = { ...BOOKING_STATUS_LABELS, requested: "Awaiting your answer" }

export default function GuideRequestsPage() {
  return (
    <PageShell>
      <GuideRequests />
    </PageShell>
  )
}

async function GuideRequests() {
  const session = await requireSessionPage("/guide-requests")
  const [requests, isGuide] = await Promise.all([getGuideRequests(session.user.id), hasGuideProfile(session.user.id)])
  const waiting = requests.filter((r) => canGuideRespond(r.status)).length

  return (
    <>
      <PageIntro title="Guide requests">
        {waiting > 0
          ? `${waiting} ${waiting === 1 ? "request is" : "requests are"} waiting for your answer.`
          : "Travellers who chose you as their guide."}
      </PageIntro>
      {requests.length === 0 ? (
        <EmptyState>
          {isGuide ? (
            <p>No requests yet. They&apos;ll show up here once travellers find you.</p>
          ) : (
            <>
              <p>You&apos;re not a guide yet.</p>
              <Button nativeButton={false} render={<Link href="/become-a-guide" />}>
                Become a guide
              </Button>
            </>
          )}
        </EmptyState>
      ) : (
        <ul className="grid gap-4">
          {requests.map((r) => (
            <li key={r.id}>
              <BookingCard
                booking={r}
                person={{ name: r.touristName, image: r.touristImage, label: "Traveller" }}
                messageLabel={`From ${r.touristName.split(" ")[0]}`}
                responseLabel="Your reply"
                statusLabels={GUIDE_STATUS_LABELS}
                actions={
                  canGuideRespond(r.status) && (
                    <BookingResponseActions bookingId={r.id} touristFirstName={r.touristName.split(" ")[0]} />
                  )
                }
              >
                <TouristContact request={r} />
              </BookingCard>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

// Telefon turiste stiže sa servera samo za prihvaćen zahtev (lib/queries/bookings.ts).
function TouristContact({ request: r }: { request: GuideRequest }) {
  const firstName = r.touristName.split(" ")[0]

  if (r.status === "requested") {
    return (
      <p className="text-xs text-muted-foreground">
        {firstName}&apos;s phone number is shared with you once you accept.
      </p>
    )
  }
  if (r.status !== "accepted") return null
  if (!r.touristPhone) {
    return <p className="text-xs text-muted-foreground">This request was sent without a phone number.</p>
  }
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted/40 p-3 text-sm">
      <PhoneIcon className="size-4 text-muted-foreground" aria-hidden />
      <span className="text-muted-foreground">Contact {firstName}:</span>
      <a href={phoneHref(r.touristPhone)} className="font-medium underline-offset-4 hover:underline">
        {r.touristPhone}
      </a>
    </div>
  )
}
