"use client"

import { CalendarCheckIcon, ChevronDownIcon, InboxIcon, LogOutIcon, MapIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authClient } from "@/lib/auth-client"
import { initials } from "@/lib/utils"

type AccountMenuProps = { name: string; isGuide: boolean }

// Meni prijavljenog korisnika: rezervacije, zahtevi (za vodiče) i odjava.
export function AccountMenu({ name, isGuide }: AccountMenuProps) {
  const router = useRouter()

  async function signOut() {
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="gap-2 px-1.5" aria-label="Account menu" />}>
        <Avatar size="sm">
          <AvatarFallback>{initials(name)}</AvatarFallback>
        </Avatar>
        <span className="hidden max-w-32 truncate xl:inline">{name}</span>
        <ChevronDownIcon className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {/* Base UI traži da labela bude unutar grupe. */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="truncate">{name}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/bookings" />}>
          <CalendarCheckIcon />
          My bookings
        </DropdownMenuItem>
        {isGuide && (
          <DropdownMenuItem render={<Link href="/guide-requests" />}>
            <InboxIcon />
            Guide requests
          </DropdownMenuItem>
        )}
        <DropdownMenuItem render={<Link href="/become-a-guide" />}>
          <MapIcon />
          {isGuide ? "My guide applications" : "Become a guide"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
