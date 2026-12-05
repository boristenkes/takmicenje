// Pravila za recenzije vodiča. Recenziju ostavlja turista čiji je zahtev prihvaćen,
// tek kad dan ture prođe (u vremenskoj zoni grada), jednom po rezervaciji.

export const RATING_MIN = 1
export const RATING_MAX = 5

export const REVIEW_LIMITS = {
  comment: { min: 10, max: 1000 },
} as const

export const RATING_LABELS: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very good",
  5: "Excellent",
}

// Javno se prikazuje samo ime i inicijal prezimena autora: "Toby Tourist" -> "Toby T."
export function shortName(name: string) {
  const [first, ...rest] = name.trim().split(/\s+/)
  const last = rest.at(-1)
  return last ? `${first} ${last[0]!.toUpperCase()}.` : first
}

// 4.666 -> "4.7"
export const formatRating = (value: number) => value.toFixed(1)
