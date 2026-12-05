"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/form-field"
import { PasswordField } from "@/components/password-field"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { safeRedirectPath } from "@/lib/redirect"

export function SignInForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    setPending(true)
    setError(null)

    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    })

    if (error) {
      setError(error.message ?? "Could not log in. Please try again.")
      setPending(false)
      return
    }

    router.replace(safeRedirectPath(new URLSearchParams(window.location.search).get("redirectTo")))
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <FormError message={error} />
      <FormField label="Email" name="email" type="email" autoComplete="email" required />
      <PasswordField label="Password" name="password" autoComplete="current-password" required />
      <Button type="submit" size="lg" className="h-10" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </Button>
    </form>
  )
}
