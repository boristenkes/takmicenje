// Konačan naziv još nije izabran (docs/PROJECT.md) — menja se na jednom mestu.
export const SITE = {
  name: "WheelHost",
  tagline: "Local skate, BMX, scooter & inline guides",
} as const

export const CITIES = ["Barcelona", "Lisbon", "Berlin", "Paris", "Belgrade"] as const

export const DISCIPLINES = ["Skateboard", "BMX", "Scooter", "Inline skates"] as const

export const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#parents", label: "For parents" },
  { href: "#gear", label: "Gear rental" },
  { href: "#guides", label: "Become a guide" },
  { href: "#faq", label: "FAQ" },
] as const
