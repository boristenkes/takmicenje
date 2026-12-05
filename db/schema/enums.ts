import { pgEnum } from "drizzle-orm/pg-core"

import { BOOKING_STATUSES, TIME_SLOTS } from "@/lib/bookings"
import { DISCIPLINES, GUIDE_STATUSES, SKILL_LEVELS } from "@/lib/guides"
import { NOTIFICATION_TYPES } from "@/lib/notifications"
import { USER_ROLES } from "@/lib/roles"

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]]

export const disciplineEnum = pgEnum("discipline", values(DISCIPLINES))
export const skillLevelEnum = pgEnum("skill_level", values(SKILL_LEVELS))
export const guideStatusEnum = pgEnum("guide_status", GUIDE_STATUSES)
export const userRoleEnum = pgEnum("user_role", USER_ROLES)
export const bookingStatusEnum = pgEnum("booking_status", BOOKING_STATUSES)
export const timeSlotEnum = pgEnum("time_slot", values(TIME_SLOTS))
export const notificationTypeEnum = pgEnum("notification_type", NOTIFICATION_TYPES)
