// Brojevi telefona se čuvaju onako kako ih je korisnik uneo (radi čitljivosti),
// a proveravaju se po broju cifara u međunarodnom formatu (E.164: do 15 cifara).

const ALLOWED = /^\+[\d\s().-]+$/

export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "")
  return ALLOWED.test(value) && digits.length >= 8 && digits.length <= 15
}

// Sažima razmake: "  +381  64 123 " -> "+381 64 123"
export const tidyPhone = (value: string) => value.trim().replace(/\s+/g, " ")

// Link za poziv: "+381 64 123 4567" -> "tel:+381641234567"
export const phoneHref = (value: string) => `tel:+${value.replace(/\D/g, "")}`
