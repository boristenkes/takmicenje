// Osnovni podaci (gradovi): `pnpm db:seed`. Gradovi + demo podaci za prezentaciju: `pnpm db:seed:demo`.
// Može više puta: gradovi se ne dupliraju, a demo podaci se brišu i ubacuju ponovo.
import { config } from "dotenv"
import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import * as schema from "./schema"
import { seedDemo } from "./seed/demo"

config({ path: ".env.local", quiet: true })

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set (.env.local)")

const client = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 })
const db = drizzle(client, { schema })

const CITIES: (typeof schema.cities.$inferInsert)[] = [
  { slug: "barcelona", name: "Barcelona", countryCode: "ES", timezone: "Europe/Madrid", currency: "EUR" },
  { slug: "lisbon", name: "Lisbon", countryCode: "PT", timezone: "Europe/Lisbon", currency: "EUR" },
  { slug: "berlin", name: "Berlin", countryCode: "DE", timezone: "Europe/Berlin", currency: "EUR" },
  { slug: "paris", name: "Paris", countryCode: "FR", timezone: "Europe/Paris", currency: "EUR" },
  { slug: "belgrade", name: "Belgrade", countryCode: "RS", timezone: "Europe/Belgrade", currency: "RSD" },
]

async function main() {
  const inserted = await db
    .insert(schema.cities)
    .values(CITIES)
    .onConflictDoNothing({ target: schema.cities.slug })
    .returning({ name: schema.cities.name })

  console.log(`Cities: ${inserted.length} added, ${CITIES.length - inserted.length} already present.`)

  if (process.argv.includes("--demo")) await seedDemo(db)
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => client.end())
