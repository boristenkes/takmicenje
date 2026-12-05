import { CalendarIcon, MessageCircleIcon, UsersIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DISCIPLINE_LABELS,
  LANGUAGE_LABELS,
  SKILL_LEVEL_LABELS,
  type Discipline,
  type LanguageCode,
  type SkillLevel,
} from "@/lib/guides"
import { cn, initials } from "@/lib/utils"

// Delovi prikaza vodiča koje dele kartica u pretrazi i stranica profila.

export function GuideAvatar({
  name,
  image,
  size = "lg",
  className,
}: {
  name: string
  image: string | null
  size?: "lg" | "xl"
  className?: string
}) {
  return (
    <Avatar size="lg" className={cn(size === "xl" && "size-20 text-xl", className)}>
      {image && <AvatarImage src={image} alt="" />}
      <AvatarFallback className={cn(size === "xl" && "text-xl")}>{initials(name)}</AvatarFallback>
    </Avatar>
  )
}

export function GuideTags({ disciplines, levels }: { disciplines: Discipline[]; levels: SkillLevel[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {disciplines.map((d) => (
        <Badge key={d}>{DISCIPLINE_LABELS[d]}</Badge>
      ))}
      {levels.map((l) => (
        <Badge key={l} variant="outline">
          {SKILL_LEVEL_LABELS[l]}
        </Badge>
      ))}
    </div>
  )
}

export function languageNames(codes: string[]) {
  return codes.map((c) => LANGUAGE_LABELS[c as LanguageCode] ?? c.toUpperCase())
}

type GuideFactsProps = {
  languages: string[]
  minAge: number
  ridingSince: number | null
  className?: string
  children?: React.ReactNode
}

// Jezici, uzrast i iskustvo; `children` su dodatne stavke (<GuideFact>).
export function GuideFacts({ languages, minAge, ridingSince, className, children }: GuideFactsProps) {
  return (
    <dl className={cn("grid gap-1.5 text-sm text-muted-foreground", className)}>
      <GuideFact icon={MessageCircleIcon} label="Languages">
        {languageNames(languages).join(", ")}
      </GuideFact>
      <GuideFact icon={UsersIcon} label="Riders">
        Ages {minAge}+
      </GuideFact>
      {ridingSince && (
        <GuideFact icon={CalendarIcon} label="Experience">
          Riding since {ridingSince}
        </GuideFact>
      )}
      {children}
    </dl>
  )
}

export function GuideFact({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      <dt className="sr-only">{label}</dt>
      <Icon className="size-4 shrink-0" />
      <dd>{children}</dd>
    </div>
  )
}
