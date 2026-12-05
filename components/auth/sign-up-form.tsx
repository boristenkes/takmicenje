"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { FormError } from "@/components/auth/form-error"
import { FormField } from "@/components/form-field"
import { PasswordField } from "@/components/password-field"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/lib/auth-config"
import { safeRedirectPath } from "@/lib/redirect"

export function SignUpForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const password = String(form.get("password"))

    if (password !== String(form.get("confirmPassword"))) {
      setError("Passwords don't match.")
      return
    }

    setPending(true)
    setError(null)

    // Better Auth posle registracije odmah prijavljuje korisnika.
    const { error } = await authClient.signUp.email({
      name: String(form.get("name")).trim(),
      email: String(form.get("email")),
      password,
    })

    if (error) {
      setError(error.message ?? "Could not create your account. Please try again.")
      setPending(false)
      return
    }

    router.replace(safeRedirectPath(new URLSearchParams(window.location.search).get("redirectTo")))
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <FormError message={error} />
      <FormField label="Name" name="name" autoComplete="name" required />
      <FormField label="Email" name="email" type="email" autoComplete="email" required />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        minLength={PASSWORD_MIN_LENGTH}
        maxLength={PASSWORD_MAX_LENGTH}
        hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
        required
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        autoComplete="new-password"
        maxLength={PASSWORD_MAX_LENGTH}
        required
      />
      <Button type="submit" size="lg" className="h-10" disabled={pending}>
        {pending ? "Creating account…" : "Create account"}
      </Button>
    </form>
  )
}
