// Konačan naziv još nije izabran (docs/PROJECT.md) — menja se na jednom mestu.
export const SITE = {
  name: "WheelHost",
  tagline: "Local skate, BMX, scooter & inline guides",
} as const

// Sekcije početne strane su sa "/#..." da bi linkovi radili i sa drugih stranica.
export const NAV_LINKS = [
  { href: "/guides", label: "Find a guide" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#parents", label: "For parents" },
  { href: "/#gear", label: "Gear rental" },
  { href: "/become-a-guide", label: "Become a guide" },
  { href: "/#faq", label: "FAQ" },
] as const
