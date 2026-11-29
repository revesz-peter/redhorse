import { auth } from "@/lib/auth/server"

// Proxies the browser auth client to Neon Auth.
export const { GET, POST, PUT, DELETE, PATCH } = auth.handler()
