import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"

// Next.js čita .env.local, pa ga čita i drizzle-kit.
config({ path: ".env.local" })

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set (.env.local)")
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema/index.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL },
})
