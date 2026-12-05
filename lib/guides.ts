// Opcije i ograničenja za profil vodiča. Deli ih šema baze, validacija i forma.

export const DISCIPLINES = [
  { value: "skateboard", label: "Skateboard" },
  { value: "bmx", label: "BMX" },
  { value: "scooter", label: "Scooter" },
  { value: "inline", label: "Inline skates" },
] as const

export const SKILL_LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const

// ISO 639-1 kodovi; lista se lako proširuje.
export const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "ca", label: "Catalan" },
  { value: "pt", label: "Portuguese" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "it", label: "Italian" },
  { value: "nl", label: "Dutch" },
  { value: "sr", label: "Serbian" },
] as const

export const GUIDE_STATUSES = ["pending", "approved", "rejected"] as const

// Nova prijava se za sada odmah odobrava; kad dođe admin panel, ovde ide "pending".
export const DEFAULT_GUIDE_STATUS: (typeof GUIDE_STATUSES)[number] = "approved"

export type Discipline = (typeof DISCIPLINES)[number]["value"]
export type SkillLevel = (typeof SKILL_LEVELS)[number]["value"]
export type LanguageCode = (typeof LANGUAGES)[number]["value"]

export const GUIDE_LIMITS = {
  headline: { min: 10, max: 80 },
  bio: { min: 80, max: 1500 },
  area: { max: 160 },
  minAge: { min: 4, max: 18, default: 8 },
  ridingSinceMin: 1960,
} as const

const labels = <T extends readonly { value: string; label: string }[]>(list: T) =>
  Object.fromEntries(list.map((o) => [o.value, o.label])) as Record<T[number]["value"], string>

export const DISCIPLINE_LABELS = labels(DISCIPLINES)
export const SKILL_LEVEL_LABELS = labels(SKILL_LEVELS)
export const LANGUAGE_LABELS = labels(LANGUAGES)
