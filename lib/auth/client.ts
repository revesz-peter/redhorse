"use client"

import { createAuthClient } from "@neondatabase/auth/next"

// Talks to the same-origin proxy at /api/auth. Takes no options by design.
export const authClient = createAuthClient()
