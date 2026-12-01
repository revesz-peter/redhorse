import { cn } from "@/lib/utils"

const threads = [
  { name: "Add profile photo uploads", meta: "6 agents", active: true },
  { name: "Fix flaky signup tests", meta: "PR #418" },
  { name: "Wrath · staging audit", meta: "2 findings" },
  { name: "Rate limits on the public API", meta: "PR #515 ready" },
  { name: "Rebuild search in batches", meta: "working · 9 h" },
  { name: "Bump Next.js and fix types", meta: "merged" },
]

const places = ["Wrath audits", "Servers", "Audit log", "Settings"]

const activity = [
  ["09:41:02", "agent-1", "opened PR #421 · +312 −18"],
  ["09:40:47", "agent-2", "sharp: 3 sizes written to avatars/"],
  ["09:40:31", "agent-5", "EXIF stripped · test added"],
  ["09:40:12", "agent-3", "browser check: crop dialog on 390 px"],
  ["09:39:58", "runtime", "denied POST paste.example.net"],
  ["09:39:40", "agent-4", "retry on 3G profile · 1 check failing"],
]

const checks = [
  { name: "Unit tests", state: "186 passing", ok: true },
  { name: "Browser", state: "4 of 5 flows", ok: false },
  { name: "Types", state: "clean", ok: true },
  { name: "CI", state: "queued", ok: false },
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
    <div aria-hidden="true" className="text-left select-none">
      {/* App toolbar */}
      <div className="flex items-center gap-3 border-b border-foreground/8 px-4 py-2.5">
        <span className="font-pixel text-[15px] leading-none text-red">
          redhorse
        </span>
        <span className="font-mono text-[10.5px] text-muted-foreground max-sm:hidden">
          your-team / app / thread #92
        </span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
          <span className="size-1.5 rounded-full bg-success" />
          sandbox fleet healthy
        </span>
        <span className="rounded-md bg-foreground/6 px-2 py-0.5 font-mono text-[10px] text-foreground/70 max-sm:hidden">
          ⌘K
        </span>
      </div>

      <div className="grid grid-cols-[13rem_minmax(0,1fr)] max-md:grid-cols-1 lg:min-h-[34rem] lg:grid-cols-[13rem_minmax(0,1fr)_17rem]">
        <aside className="flex flex-col border-r border-foreground/8 p-4 max-md:hidden">
          <span className="flex items-center justify-between rounded-lg bg-foreground/6 px-2.5 py-1.5 text-[11.5px] text-foreground/80">
            New thread
            <span className="font-mono text-[10px] text-muted-foreground">
              N
            </span>
          </span>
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
          <ul className="mt-auto space-y-1 border-t border-foreground/8 pt-3">
            {places.map((p) => (
              <li
                key={p}
                className="px-2.5 py-1 text-[11.5px] text-foreground/60"
              >
                {p}
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex min-w-0 flex-col p-4 sm:p-5">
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
          <ul className="mt-4 divide-y divide-foreground/6 rounded-xl bg-background ring-1 ring-foreground/8">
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

          <p className="mt-5 font-mono text-[9.5px] tracking-[0.16em] text-muted-foreground uppercase">
            Activity
          </p>
          <ol className="mt-2 space-y-1.5 font-mono text-[10.5px] leading-snug lg:flex-1">
            {activity.map(([time, who, what]) => (
              <li key={time} className="flex gap-3">
                <span className="shrink-0 text-muted-foreground max-sm:hidden">
                  {time}
                </span>
                <span
                  className={cn(
                    "w-14 shrink-0",
                    who === "runtime" ? "text-red" : "text-foreground/60"
                  )}
                >
                  {who}
                </span>
                <span className="min-w-0 truncate text-foreground/80">
                  {what}
                </span>
              </li>
            ))}
          </ol>

          {/* Composer */}
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-background px-3 py-2.5 ring-1 ring-foreground/10">
            <span className="flex-1 truncate text-[11.5px] text-muted-foreground">
              Steer the agents, or ask for a change…
            </span>
            <span className="font-mono text-[10px] text-muted-foreground max-sm:hidden">
              @agent-3
            </span>
            <span className="grid size-6 place-items-center rounded-md bg-brand text-[11px] text-primary-foreground">
              ↑
            </span>
          </div>
        </div>

        <aside className="flex flex-col gap-6 border-l border-foreground/8 p-4 max-lg:hidden">
          <section>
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
          </section>

          <section className="border-t border-foreground/8 pt-4">
            <p className="font-mono text-[9.5px] tracking-[0.16em] text-muted-foreground uppercase">
              Checks · PR #421
            </p>
            <ul className="mt-3 space-y-2">
              {checks.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between gap-2 text-[11px]"
                >
                  <span className="flex items-center gap-2 text-foreground/80">
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        c.ok ? "bg-success" : "animate-pulse bg-brand"
                      )}
                    />
                    {c.name}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {c.state}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-auto border-t border-foreground/8 pt-4">
            <p className="font-mono text-[9.5px] tracking-[0.16em] text-muted-foreground uppercase">
              Preview
            </p>
            <div className="mt-3 overflow-hidden rounded-lg bg-background ring-1 ring-foreground/10">
              <p className="border-b border-foreground/8 px-2.5 py-1.5 font-mono text-[9.5px] text-muted-foreground">
                pr-421.preview.your-team.dev
              </p>
              <div className="flex items-center gap-2.5 p-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-[11px] text-primary-foreground">
                  DK
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium">
                    Dóra Kovács
                  </span>
                  <span className="block text-[10px] text-muted-foreground">
                    Change photo · Remove
                  </span>
                </span>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}
