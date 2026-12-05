import { Hero } from "@/components/landing/hero"
import {
  BecomeGuide,
  Faq,
  ForParents,
  GearRental,
  HowItWorks,
} from "@/components/landing/features"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <ForParents />
        <GearRental />
        <BecomeGuide />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
