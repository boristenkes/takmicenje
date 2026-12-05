import { pgEnum } from "drizzle-orm/pg-core"

import { DISCIPLINES, GUIDE_STATUSES, SKILL_LEVELS } from "@/lib/guides"
import { USER_ROLES } from "@/lib/roles"

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]]

export const disciplineEnum = pgEnum("discipline", values(DISCIPLINES))
export const skillLevelEnum = pgEnum("skill_level", values(SKILL_LEVELS))
export const guideStatusEnum = pgEnum("guide_status", GUIDE_STATUSES)
export const userRoleEnum = pgEnum("user_role", USER_ROLES)
