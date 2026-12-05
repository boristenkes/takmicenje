import type { Metadata } from "next"

import { AuthCard } from "@/components/auth/auth-card"
import { AuthSwitchLink } from "@/components/auth/auth-switch-link"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata: Metadata = { title: "Log in" }

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      description="Log in to manage your bookings."
      footer={
        <p>
          New here?{" "}
          <AuthSwitchLink to="/register">Create an account</AuthSwitchLink>
        </p>
      }
    >
      <SignInForm />
    </AuthCard>
  )
}
