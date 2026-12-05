// Svaka tabela je u svom fajlu; ovde se samo ponovo izvoze.
// Svaka tabela ima `.enableRLS()`: Supabase Data API (anon ključ) nema pristup,
// a aplikacija radi kao `postgres` (BYPASSRLS), pa je RLS ne ograničava.
// Posle izmene: `pnpm db:generate` pa `pnpm db:migrate`.
export * from "./users"
export * from "./sessions"
export * from "./accounts"
export * from "./verifications"
export * from "./relations"
