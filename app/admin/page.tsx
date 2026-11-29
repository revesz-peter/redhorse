import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { connection } from "next/server"

import { auth, isAdmin } from "@/lib/auth/server"
import { pool } from "@/lib/db"
import { SignOutButton } from "./sign-out-button"

export const metadata: Metadata = {
  title: "Admin · Redhorse",
  robots: { index: false },
}

type Request = {
  id: string
  name: string
  email: string
  company: string
  team_size: string
  intent: string
  created_at: Date
}
type Subscriber = { email: string; created_at: Date }

const when = (d: Date) => d.toISOString().slice(0, 16).replace("T", " ")

export default async function AdminPage() {
  await connection() // per-request page: never prerendered
  // Authorize here, not only in proxy.ts: a session is required, and the email must be on ADMIN_EMAILS.
  const { data: session } = await auth.getSession()
  if (!session?.user) redirect("/auth/sign-in")

  if (!isAdmin(session.user.email)) {
    return (
      <main className="relative isolate grid min-h-svh place-items-center px-4 text-center">
        <div>
          <p className="font-mono text-sm text-muted-foreground">
            Signed in as {session.user.email}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em]">
            Not on the admin list.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Ask a teammate to add your email to ADMIN_EMAILS.
          </p>
          <div className="mt-6">
            <SignOutButton />
          </div>
        </div>
      </main>
    )
  }

  const [requests, subscribers] = await Promise.all([
    pool.query<Request>(
      "select id, name, email, company, team_size, intent, created_at from access_requests order by created_at desc limit 200"
    ),
    pool.query<Subscriber>(
      "select email, created_at from launch_list order by created_at desc limit 200"
    ),
  ])

  return (
    <main className="relative isolate mx-auto min-h-svh max-w-5xl px-5 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[15px] tracking-tight">
            redhorse · admin
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Signed in as {session.user.email}
          </p>
        </div>
        <SignOutButton />
      </header>

      <section aria-labelledby="requests" className="mt-10">
        <h1
          id="requests"
          className="font-display text-3xl font-semibold tracking-[-0.035em]"
        >
          Waitlist requests{" "}
          <span className="text-muted-foreground">({requests.rowCount})</span>
        </h1>
        <div className="mt-4 overflow-x-auto rounded-xl ring-1 ring-foreground/10">
          <table className="w-full text-left text-sm">
            <thead className="font-mono text-[11px] text-muted-foreground uppercase">
              <tr className="border-b border-foreground/10">
                <th className="px-4 py-3 font-normal">Received</th>
                <th className="px-4 py-3 font-normal">Name</th>
                <th className="px-4 py-3 font-normal">Email</th>
                <th className="px-4 py-3 font-normal">Company</th>
                <th className="px-4 py-3 font-normal">Team</th>
                <th className="px-4 py-3 font-normal">For</th>
              </tr>
            </thead>
            <tbody>
              {requests.rows.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-foreground/6 last:border-0"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {when(r.created_at)}
                  </td>
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3">{r.email}</td>
                  <td className="px-4 py-3">{r.company}</td>
                  <td className="px-4 py-3">{r.team_size}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {r.intent === "server" ? "server" : "access"}
                  </td>
                </tr>
              ))}
              {requests.rowCount === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-muted-foreground"
                  >
                    No requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="launch" className="mt-12">
        <h2
          id="launch"
          className="font-display text-3xl font-semibold tracking-[-0.035em]"
        >
          Launch list{" "}
          <span className="text-muted-foreground">
            ({subscribers.rowCount})
          </span>
        </h2>
        <ul className="mt-4 divide-y divide-foreground/6 rounded-xl ring-1 ring-foreground/10">
          {subscribers.rows.map((s) => (
            <li
              key={s.email}
              className="flex justify-between gap-4 px-4 py-3 text-sm"
            >
              <span>{s.email}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {when(s.created_at)}
              </span>
            </li>
          ))}
          {subscribers.rowCount === 0 && (
            <li className="px-4 py-6 text-center text-sm text-muted-foreground">
              Nobody yet.
            </li>
          )}
        </ul>
      </section>
    </main>
  )
}
