// Uloge korisnika. Admina dodajemo ručno u bazi: UPDATE users SET role = 'admin' WHERE email = '...'.
export const USER_ROLES = ["user", "admin"] as const
export type UserRole = (typeof USER_ROLES)[number]
export const DEFAULT_USER_ROLE: UserRole = "user"
