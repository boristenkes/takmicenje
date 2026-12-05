<!-- Sekcije ispod su naše; blokovi između BEGIN/END komentara generiše `next dev`, ne diraj ih. -->

## Orijentacija u projektu

Projekat je Next.js (App Router) aplikacija, pnpm, TypeScript, Tailwind. Rute i layout-i su u `app/`.

### Najvažnija pravila

1. **Verzije biblioteka.** Pre rada proveri verzije u `package.json`. Ako je neka biblioteka novija od onoga što poznaješ (Next.js, React, Tailwind, Drizzle...), prvo pročitaj zvaničnu dokumentaciju ili changelog (za Next.js: `node_modules/next/dist/docs/`) i upoznaj se sa bitnim promenama, pa tek onda piši kod.
2. **Ne pretpostavljaj.** Za odluke koje utiču na arhitekturu,
   poslovnu logiku ili ponašanje aplikacije, ako zahtev nije jasan, postavi pitanje pre implementacije. Za manje tehničke odluke
   koristi postojeće obrasce u projektu i razumne pretpostavke.

### Komponente

- Pre pisanja UI-ja pogledaj `components/`. Ako već postoji odgovarajuća komponenta, koristi nju umesto da pravis novu.
- Ako ne postoji, napravi je u `components/` tako da bude ponovo upotrebljiva, a ne jednokratna u okviru jedne stranice.

### Baza podataka

- Verovatno koristimo **Drizzle ORM**. Proveri `package.json` da li je instaliran.
- Definicije tabela (schema) i konfiguracija su u Drizzle folderu/fajlovima (npr. `db/schema.ts`, `drizzle.config.ts`). Pre rada sa podacima pročitaj schema fajlove, ne izmišljaj kolone ni tabele.
- Izmene schema-e prate migracije; nemoj ručno menjati generisane migracije.

### Utility funkcije

- Pre nego što napišeš helper, proveri da li već postoji u utility folderu (npr. `lib/` ili `utils/`) i iskoristi ga.
- Ako ti treba nova pomoćna funkcija, napravi je i dodaj u odgovarajući folder (ne inline u komponenti ako može da se ponovo koristi).
- Ako nisi siguran gde nešto treba da stoji, pitaj.

## Project Context

Before implementing features or making product-related
decisions, read `docs/PROJECT.md`.

This document contains the complete product description,
requirements, functionality and business logic.

Treat it as the primary source of truth for understanding
what the application should do.

If a requirement is unclear or contradicts the existing
implementation, ask for clarification instead of making
assumptions.

Keep the documentation updated when significant product
requirements change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
