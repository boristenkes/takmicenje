"use client"

import { CircleCheckIcon } from "lucide-react"
import { startTransition, useActionState, useEffect, useRef, useState } from "react"

import { applyAsGuide, type GuideApplicationState } from "@/app/become-a-guide/actions"
import { FormError } from "@/components/auth/form-error"
import { ChoiceChips } from "@/components/choice-chips"
import { Field, fieldDescribedBy } from "@/components/field"
import { FormField } from "@/components/form-field"
import { TextareaField } from "@/components/textarea-field"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DISCIPLINES, GUIDE_LIMITS, LANGUAGES, SKILL_LEVELS } from "@/lib/guides"

type GuideApplicationFormProps = {
  /** Gradovi u kojima korisnik još nije vodič. */
  cities: { id: string; name: string }[]
}

const initialState: GuideApplicationState = { status: "idle" }
const { headline, bio, area, minAge, ridingSinceMin } = GUIDE_LIMITS

export function GuideApplicationForm({ cities }: GuideApplicationFormProps) {
  const [state, formAction, pending] = useActionState(applyAsGuide, initialState)
  const [dismissed, setDismissed] = useState<GuideApplicationState | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Posle greške fokusira prvo neispravno polje (za grupu čipova, njen prvi checkbox).
  useEffect(() => {
    if (state.status !== "error") return
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
    const target = invalid?.matches("fieldset") ? invalid.querySelector<HTMLElement>("input") : invalid
    target?.focus()
    invalid?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [state])

  if (state.status === "success" && state !== dismissed) {
    return (
      <div role="status" className="grid justify-items-start gap-4 rounded-2xl border bg-card p-6 sm:p-8">
        <CircleCheckIcon className="size-8 text-primary" />
        <div className="grid gap-1">
          <h2 className="text-xl font-semibold">Application for {state.cityName} sent!</h2>
          <p className="text-muted-foreground">
            Our team reviews every guide. Once approved, travellers searching in {state.cityName} will
            find your profile — you can follow the status on this page.
          </p>
        </div>
        {cities.length > 0 && (
          <Button variant="outline" onClick={() => setDismissed(state)}>
            Apply in another city
          </Button>
        )}
      </div>
    )
  }

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {}
  const err = (field: keyof typeof errors) => errors[field]?.[0]

  // Šaljemo ručno (bez `action` na formi) da React ne bi resetovao polja posle greške.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => formAction(formData))
  }

  const currentYear = new Date().getFullYear()

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-8">
      {state.status === "error" && <FormError message={state.message ?? null} />}

      <FormSection title="Where you ride" description="One application per city — you can add more cities later.">
        <Field label="City" htmlFor="cityId" error={err("cityId")}>
          <Select name="cityId" items={cities.map((c) => ({ value: c.id, label: c.name }))}>
            <SelectTrigger
              id="cityId"
              className="h-10 w-full"
              aria-invalid={err("cityId") ? true : undefined}
              aria-describedby={fieldDescribedBy("cityId", { error: err("cityId") })}
            >
              <SelectValue placeholder="Choose a city" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <FormField
          label="Area of the city (optional)"
          name="area"
          maxLength={area.max}
          placeholder="e.g. Barceloneta, El Raval and MACBA"
          hint="Roughly where you ride. The exact meeting point is shared only after a booking is confirmed."
          error={err("area")}
        />
      </FormSection>

      <FormSection title="About you as a guide" description="Write it for this city: your spots, your scene, what a session looks like.">
        <FormField
          label="Headline"
          name="headline"
          minLength={headline.min}
          maxLength={headline.max}
          placeholder="e.g. Street skater showing you Barcelona's best plazas"
          hint={`A one-line intro shown in search results (max ${headline.max} characters).`}
          error={err("headline")}
          required
        />
        <TextareaField
          label="Your story in this city"
          name="bio"
          rows={7}
          minLength={bio.min}
          maxLength={bio.max}
          placeholder="How long you've ridden here, which spots you'll show, how you work with kids and beginners…"
          hint={`${bio.min}–${bio.max} characters. Travellers read this to decide whether to ride with you.`}
          error={err("bio")}
          required
        />
        <FormField
          label="Riding since (optional)"
          name="ridingSince"
          type="number"
          inputMode="numeric"
          min={ridingSinceMin}
          max={currentYear}
          placeholder={String(currentYear - 10)}
          className="sm:max-w-48"
          error={err("ridingSince")}
        />
      </FormSection>

      <FormSection title="Who you guide" description="Search shows you only to riders who match.">
        <ChoiceChips legend="Disciplines" name="disciplines" options={DISCIPLINES} error={err("disciplines")} />
        <ChoiceChips legend="Levels you teach" name="levels" options={SKILL_LEVELS} error={err("levels")} />
        <ChoiceChips legend="Languages you speak" name="languages" options={LANGUAGES} error={err("languages")} />
        <FormField
          label="Youngest rider you take"
          name="minAge"
          type="number"
          inputMode="numeric"
          min={minAge.min}
          max={minAge.max}
          defaultValue={minAge.default}
          hint="Riders under 18 always come with a parent or guardian."
          className="sm:max-w-48"
          error={err("minAge")}
          required
        />
      </FormSection>

      <FormSection title="Show your riding (optional)" description="Clips help travellers pick a guide.">
        <FormField
          label="Instagram username"
          name="instagram"
          placeholder="yourname"
          autoCapitalize="none"
          autoCorrect="off"
          error={err("instagram")}
        />
        <FormField
          label="Link to a riding clip"
          name="videoUrl"
          type="url"
          placeholder="https://youtube.com/…"
          error={err("videoUrl")}
        />
      </FormSection>

      <Button type="submit" size="lg" className="h-11 sm:w-fit sm:px-8" disabled={pending}>
        {pending ? "Submitting…" : "Become a guide"}
      </Button>
    </form>
  )
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-5 rounded-2xl border bg-card p-5 sm:p-7">
      <div className="grid gap-1">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}
