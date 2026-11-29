// Applies db/migrations/*.sql in order, once each, over the DIRECT (unpooled) connection.
// Usage: pnpm db:migrate   (reads DATABASE_URL_UNPOOLED from .env.local)
import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"
import pg from "pg"

const url = process.env.DATABASE_URL_UNPOOLED
if (!url) {
  console.error("DATABASE_URL_UNPOOLED is not set. Run `neon env pull` first.")
  process.exit(1)
}

const dir = join(import.meta.dirname, "..", "db", "migrations")
const client = new pg.Client({ connectionString: url.replace("sslmode=require", "sslmode=verify-full") })
await client.connect()

try {
  await client.query(
    "create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())"
  )
  const done = new Set((await client.query("select name from _migrations")).rows.map((r) => r.name))
  const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()

  for (const file of files) {
    if (done.has(file)) {
      console.log(`skip   ${file}`)
      continue
    }
    const sql = await readFile(join(dir, file), "utf8")
    await client.query("begin")
    try {
      await client.query(sql)
      await client.query("insert into _migrations (name) values ($1)", [file])
      await client.query("commit")
      console.log(`apply  ${file}`)
    } catch (err) {
      await client.query("rollback")
      throw err
    }
  }
} finally {
  await client.end()
}
