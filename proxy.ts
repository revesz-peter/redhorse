import { auth } from "@/lib/auth/server"

// Redirects signed-out visitors away from the admin area. The page itself still checks the
// session and the ADMIN_EMAILS allowlist; this is only the first gate.
export default auth.middleware({ loginUrl: "/auth/sign-in" })

export const config = {
  matcher: ["/admin/:path*"],
}
