import { LayoutDashboardIcon } from "lucide-react"
import Link from "next/link"

import { SignOutButton } from "@/components/auth/sign-out-button"
import { Button } from "@/components/ui/button"
import { isAdmin } from "@/lib/authz"
import { getSession } from "@/lib/session"
import { cn } from "@/lib/utils"

type HeaderAuthProps = { layout?: "row" | "stack" }

// Dugmad za prijavu, ili ime korisnika, odjava i (za admine) link ka admin panelu. Čita sesiju, pa ide unutar <Suspense>.
export async function HeaderAuth({ layout = "row" }: HeaderAuthProps) {
  const session = await getSession()
  const stack = layout === "stack"

  if (!session) {
    return (
      <div className={cn("flex gap-2", stack ? "flex-col" : "items-center")}>
        <Button variant={stack ? "outline" : "ghost"} nativeButton={false} render={<Link href="/login" />}>
          Log in
        </Button>
        <Button nativeButton={false} render={<Link href="/register" />}>
          Sign up
        </Button>
      </div>
    )
  }

  return (
    <div className={cn("flex gap-3", stack ? "flex-col" : "items-center")}>
      {isAdmin(session) && (
        <Button
          variant={stack ? "outline" : "ghost"}
          nativeButton={false}
          render={<Link href="/admin" />}
          aria-label="Dashboard"
          title="Dashboard"
        >
          <LayoutDashboardIcon />
          {/* Na užem desktopu samo ikonica, da navbar ne pređe u dva reda. */}
          <span className={stack ? undefined : "hidden xl:inline"}>Dashboard</span>
        </Button>
      )}
      <span className={cn("truncate text-sm", stack ? "px-1 text-muted-foreground" : "hidden max-w-40 font-medium xl:inline")}>
        {stack ? `Logged in as ${session.user.name}` : session.user.name}
      </span>
      <SignOutButton variant={stack ? "outline" : "ghost"} />
    </div>
  )
}
