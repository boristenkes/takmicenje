// Datumi termina čuvaju se kao "YYYY-MM-DD" (kalendarski dan u gradu ture, bez vremenske zone).

// Današnji kalendarski dan u zadatoj IANA vremenskoj zoni, npr. "2026-12-05".
export function todayInTimeZone(timeZone: string, now = new Date()) {
  // en-CA formatira datum kao YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now)
}

export function addDays(day: string, days: number) {
  const d = new Date(`${day}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

const dayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

// "2026-12-12" -> "Sat, 12 Dec 2026"
export function formatDay(day: string) {
  return dayFormatter.format(new Date(`${day}T00:00:00Z`))
}
