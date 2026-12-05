import { BellIcon, CalendarCheckIcon, InboxIcon, LayoutDashboardIcon } from "lucide-react"
import Link from "next/link"

import { AccountMenu } from "@/components/auth/account-menu"
import { SignOutButton } from "@/components/auth/sign-out-button"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { Button } from "@/components/ui/button"
import { isAdmin } from "@/lib/authz"
import { hasGuideProfile } from "@/lib/queries/bookings"
import { getUnreadNotificationCount } from "@/lib/queries/notifications"
import { getSession } from "@/lib/session"

type HeaderAuthProps = { layout?: "row" | "stack" }

// Desni deo navbara. Neprijavljeni: prijava i registracija. Prijavljeni: Dashboard (admin),
// zvonce sa notifikacijama i meni naloga. `stack` je varijanta za mobilni meni.
// Čita sesiju, pa ide unutar <Suspense>.
export async function HeaderAuth({ layout = "row" }: HeaderAuthProps) {
  const session = await getSession()
  const stack = layout === "stack"

  if (!session) {
    return stack ? (
      <div className="flex flex-col gap-2">
        <Button variant="outline" nativeButton={false} render={<Link href="/login" />}>
          Log in
        </Button>
        <Button nativeButton={false} render={<Link href="/register" />}>
          Sign up
        </Button>
      </div>
    ) : (
      <div className="flex items-center gap-2">
        <Button variant="ghost" nativeButton={false} render={<Link href="/login" />}>
          Log in
        </Button>
        <Button nativeButton={false} render={<Link href="/register" />}>
          Sign up
        </Button>
      </div>
    )
  }

  const admin = isAdmin(session)
  const isGuide = await hasGuideProfile(session.user.id)

  if (stack) {
    const unread = await getUnreadNotificationCount(session.user.id)
    return (
      <div className="flex flex-col gap-2">
        <p className="truncate px-1 text-sm text-muted-foreground">Logged in as {session.user.name}</p>
        <StackLink href="/notifications" icon={BellIcon}>
          Notifications{unread > 0 && ` (${unread})`}
        </StackLink>
        <StackLink href="/bookings" icon={CalendarCheckIcon}>
          My bookings
        </StackLink>
        {isGuide && (
          <StackLink href="/guide-requests" icon={InboxIcon}>
            Guide requests
          </StackLink>
        )}
        {admin && (
          <StackLink href="/admin" icon={LayoutDashboardIcon}>
            Dashboard
          </StackLink>
        )}
        <SignOutButton variant="outline" />
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1">
      {admin && (
        <Button variant="ghost" nativeButton={false} render={<Link href="/admin" />} aria-label="Dashboard" title="Dashboard">
          <LayoutDashboardIcon />
          {/* Na užem desktopu samo ikonica, da navbar ne pređe u dva reda. */}
          <span className="hidden xl:inline">Dashboard</span>
        </Button>
      )}
      <NotificationBell userId={session.user.id} />
      <AccountMenu name={session.user.name} isGuide={isGuide} />
    </div>
  )
}

function StackLink({
  href,
  icon: Icon,
  children,
}: {
  href: string
  icon: React.ComponentType
  children: React.ReactNode
}) {
  return (
    <Button variant="outline" className="justify-start" nativeButton={false} render={<Link href={href} />}>
      <Icon />
      {children}
    </Button>
  )
}
