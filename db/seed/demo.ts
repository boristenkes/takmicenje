// Ubacuje demo podatke (db/seed/demo-data.ts). Pre toga briše prethodne demo naloge
// (email na DEMO_EMAIL_DOMAIN); brisanje se kaskadno prenosi na profile, zahteve,
// recenzije i notifikacije. Podaci drugih korisnika se ne diraju.
import { hashPassword } from "better-auth/crypto"
import { eq, like } from "drizzle-orm"
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js"

import * as schema from "../schema"
import {
  DEMO_BOOKINGS,
  DEMO_EMAIL_DOMAIN,
  DEMO_GUIDES,
  DEMO_PASSWORD,
  DEMO_PROFILES,
  DEMO_TOURISTS,
} from "./demo-data"
import { addDays } from "@/lib/dates"

type Db = PostgresJsDatabase<typeof schema>

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR
// Novije notifikacije ostaju nepročitane, da zvonce ima šta da pokaže.
const UNREAD_WITHIN = 2 * DAY

export const demoEmail = (key: string) => `${key}@${DEMO_EMAIL_DOMAIN}`

export async function seedDemo(db: Db) {
  const now = Date.now()
  const today = new Date(now).toISOString().slice(0, 10)
  const at = (ms: number) => new Date(Math.min(ms, now))
  const readAt = (event: Date) => (now - event.getTime() > UNREAD_WITHIN ? new Date(event.getTime() + HOUR) : null)
  const dayStart = (day: string) => new Date(`${day}T00:00:00Z`).getTime()

  const passwordHash = await hashPassword(DEMO_PASSWORD)

  const cityRows = await db.select({ id: schema.cities.id, slug: schema.cities.slug }).from(schema.cities)
  const cityId = Object.fromEntries(cityRows.map((c) => [c.slug, c.id]))

  // Prijave pregleda postojeći admin, ako ga ima (demo admin se namerno ne pravi).
  const [admin] = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.role, "admin"))
    .limit(1)

  await db.transaction(async (tx) => {
    const removed = await tx
      .delete(schema.users)
      .where(like(schema.users.email, `%@${DEMO_EMAIL_DOMAIN}`))
      .returning({ id: schema.users.id })
    if (removed.length) console.log(`Removed ${removed.length} previous demo users.`)

    // Korisnici i nalozi za prijavu emailom i lozinkom (isti oblik kao kod Better Auth registracije).
    const userId: Record<string, string> = {}
    // Vodič se registrovao nekoliko dana pre svoje prve prijave.
    const guideJoined: Record<string, number> = {}
    for (const p of DEMO_PROFILES) guideJoined[p.guide] = Math.max(guideJoined[p.guide] ?? 0, p.appliedDaysAgo + 5)

    const userRows = [
      ...DEMO_GUIDES.map((u) => ({ ...u, joinedDaysAgo: guideJoined[u.key] ?? 30 })),
      ...DEMO_TOURISTS.map((u) => ({ ...u, joinedDaysAgo: 70 })),
    ].map((u) => {
      const id = crypto.randomUUID()
      userId[u.key] = id
      const createdAt = at(now - u.joinedDaysAgo * DAY)
      return { id, name: u.name, email: demoEmail(u.key), emailVerified: true, createdAt, updatedAt: createdAt }
    })
    await tx.insert(schema.users).values(userRows)
    await tx.insert(schema.accounts).values(
      userRows.map((u) => ({
        accountId: u.id,
        providerId: "credential",
        userId: u.id,
        password: passwordHash,
        createdAt: u.createdAt,
        updatedAt: u.createdAt,
      })),
    )

    // Profili vodiča.
    const profileId: Record<string, string> = {}
    const guideUserOf: Record<string, string> = {}
    await tx.insert(schema.guideProfiles).values(
      DEMO_PROFILES.map((p) => {
        const id = crypto.randomUUID()
        profileId[p.key] = id
        guideUserOf[p.key] = userId[p.guide]!
        const createdAt = at(now - p.appliedDaysAgo * DAY)
        const reviewed = p.status !== "pending"
        return {
          id,
          userId: userId[p.guide]!,
          cityId: cityId[p.city]!,
          headline: p.headline,
          bio: p.bio,
          area: p.area,
          disciplines: p.disciplines,
          levels: p.levels,
          languages: p.languages,
          minAge: p.minAge,
          ridingSince: p.ridingSince,
          instagram: p.instagram ?? null,
          status: p.status,
          reviewedAt: reviewed ? at(createdAt.getTime() + DAY) : null,
          reviewedById: reviewed ? (admin?.id ?? null) : null,
          reviewNote: p.reviewNote ?? null,
          createdAt,
          updatedAt: createdAt,
        }
      }),
    )

    // Zahtevi, recenzije i notifikacije koje bi nastale tim redom u aplikaciji.
    const bookingRows: (typeof schema.bookings.$inferInsert)[] = []
    const reviewRows: (typeof schema.reviews.$inferInsert)[] = []
    const notificationRows: (typeof schema.notifications.$inferInsert)[] = []

    DEMO_BOOKINGS.forEach((b, i) => {
      const id = crypto.randomUUID()
      const date = addDays(today, b.day)
      const touristId = userId[b.tourist]!
      const guideUserId = guideUserOf[b.profile]!

      const createdAt =
        b.day < 0 ? at(dayStart(date) - 7 * DAY + 10 * HOUR) : at(now - (b.sentDaysAgo ?? 1) * DAY - 2 * HOUR)
      const responded = b.status !== "requested"
      const respondedAt = responded ? at(createdAt.getTime() + 3 * HOUR) : null
      const cancelledAt = b.status === "cancelled" ? at(createdAt.getTime() + DAY) : null

      bookingRows.push({
        id,
        touristId,
        guideProfileId: profileId[b.profile]!,
        date,
        timeSlot: b.slot,
        participants: b.participants,
        youngestAge: b.youngestAge,
        message: b.message,
        // Izmišljeni brojevi iz opsega rezervisanog za filmove i TV (Ofcom, +44 7700 900xxx).
        phone: `+44 7700 900${String(100 + i).padStart(3, "0")}`,
        hasOwnGear: b.hasOwnGear,
        status: b.status,
        guideResponse: b.response ?? null,
        respondedAt,
        cancelledAt,
        createdAt,
        updatedAt: cancelledAt ?? respondedAt ?? createdAt,
      })

      notificationRows.push({
        userId: guideUserId,
        type: "booking_requested",
        bookingId: id,
        createdAt,
        readAt: responded ? at(createdAt.getTime() + HOUR) : readAt(createdAt),
      })
      if (respondedAt && (b.status === "accepted" || b.status === "declined" || b.status === "cancelled")) {
        // Otkazan zahtev je ovde prvo bio prihvaćen (ima odgovor vodiča).
        const type = b.status === "declined" ? "booking_declined" : "booking_accepted"
        notificationRows.push({ userId: touristId, type, bookingId: id, createdAt: respondedAt, readAt: readAt(respondedAt) })
      }
      if (cancelledAt) {
        notificationRows.push({
          userId: guideUserId,
          type: "booking_cancelled",
          bookingId: id,
          createdAt: cancelledAt,
          readAt: readAt(cancelledAt),
        })
      }
      if (b.review) {
        const reviewedAt = at(dayStart(date) + DAY + 18 * HOUR)
        reviewRows.push({
          bookingId: id,
          guideProfileId: profileId[b.profile]!,
          authorId: touristId,
          rating: b.review.rating,
          comment: b.review.comment,
          createdAt: reviewedAt,
          updatedAt: reviewedAt,
        })
        notificationRows.push({
          userId: guideUserId,
          type: "review_received",
          bookingId: id,
          createdAt: reviewedAt,
          readAt: readAt(reviewedAt),
        })
      }
    })

    await tx.insert(schema.bookings).values(bookingRows)
    await tx.insert(schema.reviews).values(reviewRows)
    await tx.insert(schema.notifications).values(notificationRows)

    console.log(
      `Demo: ${userRows.length} users, ${DEMO_PROFILES.length} guide profiles, ${bookingRows.length} bookings, ` +
        `${reviewRows.length} reviews, ${notificationRows.length} notifications.`,
    )
  })

  if (!admin) console.log("No admin user found: guide applications are left without a reviewer.")
  console.log(`Demo accounts: <name>@${DEMO_EMAIL_DOMAIN}, password in db/seed/demo-data.ts (DEMO_PASSWORD).`)
  console.log(`  Traveller with history: ${demoEmail("emma")}`)
  console.log(`  Guide with requests:    ${demoEmail("marta")}`)
}
