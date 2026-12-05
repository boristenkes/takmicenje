import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"

import { db } from "@/db"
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
  emailAndPassword: {
    enabled: true,
  },
  // nextCookies mora biti poslednji plugin.
  plugins: [nextCookies()],
})
