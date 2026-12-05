// Postgres greška kršenja jedinstvenosti (23505). Drizzle je pakuje u `cause`.
export function isUniqueViolation(error: unknown) {
  const cause = error instanceof Error && "cause" in error ? error.cause : error
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23505"
}
