import { attachDatabasePool } from "@vercel/functions"
import { Pool } from "pg"

// One pooled client per server instance, over Neon's pooled (-pooler) connection string.
// attachDatabasePool lets Vercel Fluid compute close idle connections before an instance suspends.
const globalForDb = globalThis as unknown as { pool?: Pool }

export const pool =
  globalForDb.pool ??
  new Pool({
    // Neon URLs say sslmode=require, which pg already treats as verify-full; say so explicitly.
    connectionString: process.env.DATABASE_URL?.replace("sslmode=require", "sslmode=verify-full"),
    max: 5,
  })

if (!globalForDb.pool) {
  globalForDb.pool = pool
  attachDatabasePool(pool)
}
