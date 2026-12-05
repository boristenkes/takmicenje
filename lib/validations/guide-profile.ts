import { z } from "zod"

import { DISCIPLINES, GUIDE_LIMITS, LANGUAGES, SKILL_LEVELS } from "@/lib/guides"

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]]

const optionalText = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), schema.optional())

const { headline, bio, area, minAge, ridingSinceMin } = GUIDE_LIMITS

// Prijava za vodiča u gradu. Polja odgovaraju formi (FormData) i tabeli guide_profiles.
export const guideApplicationSchema = z.object({
  cityId: z.uuid("Choose a city."),
  headline: z
    .string()
    .trim()
    .min(headline.min, `Use at least ${headline.min} characters.`)
    .max(headline.max, `Keep it under ${headline.max} characters.`),
  bio: z
    .string()
    .trim()
    .min(bio.min, `Tell riders a bit more — at least ${bio.min} characters.`)
    .max(bio.max, `Keep it under ${bio.max} characters.`),
  area: optionalText(z.string().trim().max(area.max, `Keep it under ${area.max} characters.`)),
  disciplines: z.array(z.enum(values(DISCIPLINES))).min(1, "Pick at least one discipline."),
  levels: z.array(z.enum(values(SKILL_LEVELS))).min(1, "Pick at least one level."),
  languages: z.array(z.enum(values(LANGUAGES))).min(1, "Pick at least one language."),
  minAge: z.coerce
    .number<string>("Enter an age.")
    .int("Enter a whole number.")
    .min(minAge.min, `Minimum is ${minAge.min}.`)
    .max(minAge.max, `Maximum is ${minAge.max}.`),
  ridingSince: z.preprocess(
    (v) => (v === "" || v == null ? undefined : v),
    z.coerce
      .number<string>()
      .int("Enter a year.")
      .min(ridingSinceMin, `Enter a year after ${ridingSinceMin}.`)
      .refine((y) => y <= new Date().getFullYear(), "That year is in the future.")
      .optional(),
  ),
  instagram: optionalText(
    z
      .string()
      .trim()
      .transform((v) => v.replace(/^@/, ""))
      .pipe(z.string().regex(/^[A-Za-z0-9._]{1,30}$/, "Enter a valid Instagram username.")),
  ),
  videoUrl: optionalText(
    z.url({ protocol: /^https?$/, error: "Enter a full link starting with https://" }),
  ),
})

export type GuideApplicationInput = z.infer<typeof guideApplicationSchema>
export type GuideApplicationField = keyof GuideApplicationInput

// FormData -> objekat za validaciju (višestruke vrednosti za checkbox grupe).
export function guideApplicationFromFormData(form: FormData) {
  return {
    cityId: form.get("cityId") ?? "",
    headline: form.get("headline") ?? "",
    bio: form.get("bio") ?? "",
    area: form.get("area") ?? "",
    disciplines: form.getAll("disciplines"),
    levels: form.getAll("levels"),
    languages: form.getAll("languages"),
    minAge: form.get("minAge") ?? "",
    ridingSince: form.get("ridingSince") ?? "",
    instagram: form.get("instagram") ?? "",
    videoUrl: form.get("videoUrl") ?? "",
  }
}
