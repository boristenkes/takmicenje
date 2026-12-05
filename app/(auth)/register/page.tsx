import type { Metadata } from "next"
import Link from "next/link"

import { AuthCard } from "@/components/auth/auth-card"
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
          <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
      }
    >
      <SignUpForm />
    </AuthCard>
  )
}
