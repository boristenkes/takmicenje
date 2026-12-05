import { Suspense } from "react"

import { RedirectIfSignedIn } from "@/components/auth/redirect-if-signed-in"

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 px-5 py-16">
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      {children}
    </main>
  )
}
