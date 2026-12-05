import { z } from "zod"

import { DISCIPLINES, GUIDE_LIMITS, LANGUAGES, SKILL_LEVELS } from "@/lib/guides"

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]]

// Neispravan ili prazan parametar se ignoriše (filter se ne primenjuje), umesto greške.
const optional = <T extends z.ZodType>(schema: T) => schema.optional().catch(undefined)
const first = (v: unknown) => (Array.isArray(v) ? v[0] : v) || undefined

export const guideSearchSchema = z.object({
  city: optional(z.string().regex(/^[a-z0-9-]+$/)),
  discipline: optional(z.enum(values(DISCIPLINES))),
  level: optional(z.enum(values(SKILL_LEVELS))),
  language: optional(z.enum(values(LANGUAGES))),
  // Uzrast najmlađeg učesnika: prikazuju se vodiči čiji je minimalni uzrast <= ovog.
  age: optional(z.coerce.number().int().min(GUIDE_LIMITS.minAge.min).max(120)),
})

export type GuideSearchFilters = z.infer<typeof guideSearchSchema>

export function parseGuideSearch(params: Record<string, string | string[] | undefined>) {
  return guideSearchSchema.parse(
    Object.fromEntries(Object.keys(guideSearchSchema.shape).map((k) => [k, first(params[k])])),
  )
}
