import { cn } from "@/lib/utils"

const threads = [
  { name: "Add profile photo uploads", meta: "6 agents", active: true },
  { name: "Fix flaky signup tests", meta: "PR #418" },
  { name: "Wrath · staging audit", meta: "2 findings" },
  { name: "Bump Next.js and fix types", meta: "merged" },
]

const agents = [
  {
    id: "agent-1",
    task: "Build the upload endpoint",
    state: "PR #421 ready",
    tone: "ok",
  },
  {
    id: "agent-2",
    task: "Resize photos to three sizes",
    state: "tests passing",
    tone: "ok",
  },
  {
    id: "agent-3",
    task: "Crop and preview dialog",
    state: "checking in browser",
    tone: "run",
  },
  {
    id: "agent-4",
    task: "Upload on slow networks",
    state: "fixing a failing check",
    tone: "run",
  },
  {
    id: "agent-5",
    task: "Strip photo location data",
    state: "review comment applied",
    tone: "ok",
  },
  {
    id: "agent-6",
    task: "Avatars storage bucket",
    state: "waiting for approval",
    tone: "hold",
  },
] as const

const verdicts = [
  { v: "allow", what: "GET registry.npmjs.org" },
  { v: "allow", what: "git push agent-1/upload" },
  { v: "deny", what: "POST paste.example.net" },
  { v: "hold", what: "storage:public avatars" },
  { v: "allow", what: "npm test --filter avatar" },
]

// Green for done, black for running or waiting on a human.
const dot = {
  ok: "bg-success",
  run: "bg-brand animate-pulse",
  hold: "bg-brand",
}
const stateText = {
  ok: "text-foreground/60",
  run: "text-brand",
  hold: "text-brand",
}

/**
 * The hero "screen": an illustrative Redhorse dashboard built in HTML (no screenshots exist yet).
 * Decorative; the hero copy describes the product for assistive tech.
 */
export function Dashboard() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-[13rem_1fr] text-left select-none max-md:grid-cols-1 lg:grid-cols-[13rem_1fr_17rem]"
    >
      <aside className="border-r border-foreground/8 p-4 max-md:hidden">
        <p className="font-mono text-[11px] text-foreground/60">
          your-team/app
        </p>
        <p className="mt-5 font-mono text-[9.5px] tracking-[0.16em] text-muted-foreground uppercase">
          Threads
        </p>
        <ul className="mt-2 space-y-1">
          {threads.map((t) => (
            <li
              key={t.name}
              className={cn(
                "rounded-lg px-2.5 py-2 text-[11.5px] leading-snug",
                t.active
                  ? "bg-foreground/8 text-foreground"
                  : "text-foreground/60"
              )}
            >
              {t.name}
              <span className="mt-0.5 block font-mono text-[9.5px] text-muted-foreground">
                {t.meta}
              </span>
            </li>
          ))}
        </ul>
      </aside>

      <div className="min-w-0 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] text-muted-foreground">
              thread #92 · planned and split into 6 parts
            </p>
            <p className="mt-1 text-[15px] font-medium">
              Add profile photo uploads
            </p>
          </div>
          <span className="rounded-full bg-foreground/6 px-2 py-0.5 font-mono text-[10px] text-foreground/75 ring-1 ring-foreground/10">
            runtime on
          </span>
        </div>
        <ul className="mt-4 divide-y divide-foreground/6 rounded-xl bg-white ring-1 ring-foreground/8">
          {agents.map((a) => (
            <li
              key={a.id}
              className="flex items-center gap-3 px-3 py-2.5 text-[11.5px]"
            >
              <span
                className={cn("size-1.5 shrink-0 rounded-full", dot[a.tone])}
              />
              <span className="w-14 shrink-0 font-mono text-[10.5px] text-muted-foreground max-sm:hidden">
                {a.id}
              </span>
              <span className="min-w-0 flex-1 truncate text-foreground/85">
                {a.task}
              </span>
              <span
                className={cn(
                  "shrink-0 font-mono text-[10px] max-sm:hidden",
                  stateText[a.tone]
                )}
              >
                {a.state}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-foreground/4 px-3 py-2.5 ring-1 ring-foreground/15">
          <span className="flex-1 text-[11.5px] text-foreground/85">
            agent-6 wants to run{" "}
            <span className="font-mono text-foreground">
              storage:public avatars
            </span>
          </span>
          <span className="rounded-md bg-foreground/8 px-2.5 py-1 text-[10.5px]">
            Deny
          </span>
          <span className="rounded-md bg-brand px-2.5 py-1 text-[10.5px] text-primary-foreground">
            Approve
          </span>
        </div>
      </div>

      <aside className="border-l border-foreground/8 p-4 max-lg:hidden">
        <p className="font-mono text-[9.5px] tracking-[0.16em] text-muted-foreground uppercase">
          Runtime · verdicts
        </p>
        <ul className="mt-3 space-y-2.5">
          {verdicts.map((v, i) => (
            <li key={i} className="font-mono text-[10.5px] leading-snug">
              <span
                className={cn(
                  "inline-block w-11 uppercase",
                  v.v === "allow"
                    ? "text-success"
                    : v.v === "deny"
                      ? "text-red"
                      : "text-foreground"
                )}
              >
                {v.v}
              </span>
              <span className="text-foreground/70">{v.what}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-foreground/8 pt-3 font-mono text-[9.5px] text-muted-foreground">
          every verdict written to the audit log
        </p>
      </aside>
    </div>
  )
}
