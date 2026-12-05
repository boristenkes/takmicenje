import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"

import { db } from "@/db"
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/lib/auth-config"
import { DEFAULT_USER_ROLE, USER_ROLES } from "@/lib/roles"
import * as schema from "@/db/schema"

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
    // Tabele su u množini (users, sessions, ...), kao i fajlovi u db/schema/.
    usePlural: true,
  }),
  advanced: {
    database: { generateId: "uuid" },
  },
  user: {
    additionalFields: {
      // Uloga je u sesiji (session.user.role). `input: false` znači da je korisnik ne može
      // postaviti ni pri registraciji ni kroz update-user; menja se samo u bazi.
      role: {
        type: [...USER_ROLES],
        input: false,
        required: false,
        defaultValue: DEFAULT_USER_ROLE,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN_LENGTH,
    maxPasswordLength: PASSWORD_MAX_LENGTH,
    // Email verifikacija i reset lozinke se za sada ne rade.
    requireEmailVerification: false,
  },
  // nextCookies mora biti poslednji plugin.
  plugins: [nextCookies()],
})
