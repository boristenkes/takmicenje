import Link from "next/link"
import { Suspense } from "react"
import { MenuIcon } from "lucide-react"

import { HeaderAuth } from "@/components/auth/header-auth"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/logo"
import { NAV_LINKS, SITE } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={SITE.name}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Suspense fallback={<div className="h-8 w-40" />}>
            <HeaderAuth />
          </Suspense>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>{SITE.name}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
              {NAV_LINKS.map((l) => (
                <SheetClose
                  nativeButton={false}
                  key={l.href}
                  render={
                    <Link
                      href={l.href}
                      className="rounded-md px-3 py-2.5 text-base hover:bg-muted"
                    />
                  }
                >
                  {l.label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto p-4">
              <Suspense fallback={<div className="h-18" />}>
                <HeaderAuth layout="stack" />
              </Suspense>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
