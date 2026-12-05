import {
  BadgeCheckIcon,
  CalendarCheckIcon,
  HelmetIcon,
  LockKeyholeIcon,
  MapPinnedIcon,
  MessageCircleIcon,
  SearchIcon,
  WalletIcon,
} from "./icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Section } from "@/components/section"

const STEPS = [
  {
    icon: SearchIcon,
    title: "Search",
    text: "Pick a city, date and discipline. Add each rider with their age and level.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Choose a guide",
    text: "We only show verified guides who are free, ride your discipline and have the right gear size.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Book",
    text: "See the price per item up front. You’re charged only once the guide accepts.",
  },
  {
    icon: MapPinnedIcon,
    title: "Ride",
    text: "Get the exact meeting spot and chat in the app. Rate your guide afterwards.",
  },
]

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How it works"
      title="From search to first push in four steps."
      className="border-t bg-muted/40"
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Card className="h-full">
              <CardHeader>
                <div className="mb-3 flex items-center justify-between">
                  <s.icon className="size-5" />
                  <span className="text-sm text-muted-foreground">0{i + 1}</span>
                </div>
                <CardTitle className="text-base">{s.title}</CardTitle>
                <CardDescription>{s.text}</CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}

const TRUST = [
  {
    icon: BadgeCheckIcon,
    title: "Verified guides",
    text: "Every guide passes an identity check before their profile goes public.",
  },
  {
    icon: HelmetIcon,
    title: "Protection for kids",
    text: "Helmet and pads are required for minors, and a parent stays on the tour.",
  },
  {
    icon: LockKeyholeIcon,
    title: "Private by design",
    text: "For children we only keep a name and age. Contact goes through in-app messages.",
  },
  {
    icon: MessageCircleIcon,
    title: "Reviews from parents",
    text: "Only riders who finished a tour can leave a review — one per booking.",
  },
]

export function ForParents() {
  return (
    <Section
      id="parents"
      eyebrow="For parents"
      title="You’re paying. We make sure you can relax."
      description="Most of our riders are kids and teens. Safety and trust come first."
    >
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {TRUST.map((t) => (
          <div key={t.title} className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-card">
              <t.icon className="size-5" />
            </div>
            <div>
              <h3 className="font-medium">{t.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

const GEAR = [
  ["Skateboard", "Kids and standard decks"],
  ["BMX", "16″, 18″ and 20″ wheels"],
  ["Scooter", "Sized by rider height"],
  ["Inline skates", "Adjustable kids sizes"],
]

export function GearRental() {
  return (
    <Section
      id="gear"
      className="border-y bg-muted/40"
      eyebrow="Gear rental"
      title="Don’t pack it. Rent it."
      description="Traveling by plane with a scooter is a hassle. Pick “I need gear” per rider and we match you only with guides who have the right size."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div className="grid gap-3 sm:grid-cols-2">
          {GEAR.map(([name, note]) => (
            <Card key={name} size="sm">
              <CardHeader>
                <CardTitle>{name}</CardTitle>
                <CardDescription>{note}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <Badge variant="secondary" className="w-fit">
              Simple pricing
            </Badge>
            <CardTitle className="text-3xl font-semibold">
              €20{" "}
              <span className="text-base font-normal text-muted-foreground">
                per rider
              </span>
            </CardTitle>
            <CardDescription>Board or bike + helmet + pads.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <WalletIcon className="size-4 shrink-0" />
              €50 deposit held on your card, released after the tour.
            </p>
            <p className="flex items-center gap-2">
              <HelmetIcon className="size-4 shrink-0" />
              Gear condition checked before and after.
            </p>
          </CardContent>
        </Card>
      </div>
    </Section>
  )
}

export function BecomeGuide() {
  return (
    <Section id="guides">
      <div className="rounded-3xl bg-primary px-6 py-14 text-primary-foreground sm:px-14 sm:py-20">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium opacity-70">For local riders</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            You know the scene. Get paid to share it.
          </h2>
          <p className="mt-4 text-base opacity-80 sm:text-lg">
            Set your offers, calendar and gear. Keep 85% of every tour — our
            15% commission is lower than big marketplaces.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-8"
            nativeButton={false}
            render={<a href="/register?role=guide" />}
          >
            Become a guide
          </Button>
        </div>
      </div>
    </Section>
  )
}

const FAQ = [
  [
    "When am I charged?",
    "The amount is only held on your card until the guide accepts. If they don’t reply within 24 hours, the request expires and the hold is released.",
  ],
  [
    "Can I cancel?",
    "Yes. More than 24 hours before the tour you get a full refund. If the guide cancels, you always get a full refund, and bad weather means a free reschedule.",
  ],
  [
    "Do children need an account?",
    "No. Only adults can sign up. Kids are added as riders with a name and age, and a parent or guardian must be present on the tour.",
  ],
  [
    "Where do we meet?",
    "The exact meeting spot is shown only after the guide accepts your booking, and only to you.",
  ],
]

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Good to know"
      className="border-t"
    >
      <Accordion className="max-w-3xl">
        {FAQ.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="py-4 text-base">{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  )
}
