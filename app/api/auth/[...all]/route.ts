import { toNextJsHandler } from "better-auth/next-js"

import { auth } from "@/lib/auth"

// Better Auth obrađuje sve /api/auth/* zahteve (sign-up, sign-in, sign-out, session).
export const { GET, POST } = toNextJsHandler(auth)
