// Dozvoljava samo relativne putanje unutar aplikacije (sprečava open redirect na tuđi domen).
export function safeRedirectPath(value: string | null | undefined, fallback = "/") {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback
  }
  return value
}

// Link ka /login ili /register koji posle prijave vraća korisnika na `redirectTo`.
export function authHref(path: "/login" | "/register", redirectTo?: string | null) {
  const target = safeRedirectPath(redirectTo, "")
  return target ? `${path}?redirectTo=${encodeURIComponent(target)}` : path
}
