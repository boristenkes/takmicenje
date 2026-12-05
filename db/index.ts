import "server-only"

import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import * as schema from "./schema"

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.")
}

// U razvoju Next.js ponovo učitava module, pa klijent keširamo na globalThis
// da ne bismo otvarali novu konekciju pri svakom osvežavanju.
const globalForDb = globalThis as unknown as { pgClient?: ReturnType<typeof postgres> }

// `prepare: false` je obavezno za Supabase pooler u "transaction" modu (port 6543).
const client = globalForDb.pgClient ?? postgres(connectionString, { prepare: false })

if (process.env.NODE_ENV !== "production") globalForDb.pgClient = client

export const db = drizzle(client, { schema })
