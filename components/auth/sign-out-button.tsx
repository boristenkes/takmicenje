"use client"

import { LogOutIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

export function SignOutButton(props: Omit<React.ComponentProps<typeof Button>, "onClick">) {
  const router = useRouter()
  const [pending, setPending] = useState(false)

  async function handleClick() {
    setPending(true)
    await authClient.signOut()
    router.refresh()
    setPending(false)
  }

  return (
    <Button onClick={handleClick} disabled={pending} {...props}>
      <LogOutIcon />
      Log out
    </Button>
  )
}
