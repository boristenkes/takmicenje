import Link from "next/link"

import { Logo } from "@/components/logo"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SITE } from "@/lib/site"

type AuthCardProps = {
  title: string
  description: string
  footer: React.ReactNode
  children: React.ReactNode
}

// Zajednički okvir za stranice prijave i registracije.
export function AuthCard({ title, description, footer, children }: AuthCardProps) {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8">
      <Link href="/" aria-label={SITE.name}>
        <Logo />
      </Link>
      <Card className="w-full [--card-spacing:--spacing(6)]">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
        <CardFooter className="justify-center text-muted-foreground">{footer}</CardFooter>
      </Card>
    </div>
  )
}
