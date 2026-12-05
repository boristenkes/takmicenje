import { Suspense } from "react"

import { SiteHeader } from "@/components/landing/site-header"

// Okvir za stranice korisnika: header + sadržaj koji čita sesiju unutar Suspense.
export function PageShell({ children, width = "max-w-3xl" }: { children: React.ReactNode; width?: string }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-muted/40">
        <div className={`mx-auto grid w-full ${width} gap-8 px-5 py-10 sm:px-8 sm:py-14`}>
          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" aria-hidden />}>
            {children}
          </Suspense>
        </div>
      </main>
    </>
  )
}

export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="grid gap-2">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      {children && <p className="text-muted-foreground">{children}</p>}
    </header>
  )
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid justify-items-center gap-4 rounded-2xl border border-dashed bg-card px-6 py-12 text-center text-muted-foreground">
      {children}
    </div>
  )
}
