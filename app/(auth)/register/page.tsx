import type { Metadata } from "next"

import { AuthCard } from "@/components/auth/auth-card"
import { AuthSwitchLink } from "@/components/auth/auth-switch-link"
import { SignUpForm } from "@/components/auth/sign-up-form"

export const metadata: Metadata = { title: "Sign up" }

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Find and book local riding guides."
      footer={
        <p>
          Already have an account?{" "}
          <AuthSwitchLink to="/login">Log in</AuthSwitchLink>
        </p>
      }
    >
      <SignUpForm />
    </AuthCard>
  )
}
