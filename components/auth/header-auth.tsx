import Link from "next/link"

import { SignOutButton } from "@/components/auth/sign-out-button"
import { Button } from "@/components/ui/button"
import { getSession } from "@/lib/session"
import { cn } from "@/lib/utils"

type HeaderAuthProps = { layout?: "row" | "stack" }

// Dugmad za prijavu ili ime korisnika i odjava. Čita sesiju, pa ide unutar <Suspense>.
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
      <span className={cn("truncate text-sm", stack ? "px-1 text-muted-foreground" : "max-w-40 font-medium")}>
        {stack ? `Logged in as ${session.user.name}` : session.user.name}
      </span>
      <SignOutButton variant={stack ? "outline" : "ghost"} />
    </div>
  )
}
