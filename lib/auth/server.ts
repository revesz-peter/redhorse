import { createNeonAuth } from "@neondatabase/auth/next/server"

// Managed Better Auth (Neon Auth). Users and sessions live in the branch's `neon_auth` schema.
export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
})

/** Emails allowed into /admin, from ADMIN_EMAILS (comma-separated). Unset means nobody. */
export function isAdmin(email: string | null | undefined) {
  if (!email) return false
  const allowed = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
  return allowed.includes(email.toLowerCase())
}
