import { createAuthClient } from "better-auth/react"

// Klijent za Better Auth u client komponentama. API je na istom domenu (/api/auth).
export const authClient = createAuthClient()
