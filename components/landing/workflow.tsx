"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"
import {
  CheckIcon,
  GitMergeIcon,
  GitPullRequestIcon,
  LoaderCircleIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Kicker } from "./bits"
import { glassWarm, Holo } from "./glass"
import { useStill } from "./use-still"

const PROMPT = "Let users upload a profile photo."

const TOOLS = ["GitHub", "Slack", "Linear", "Sentry", "Skills", "MCP servers"]

const TASKS = [
  "Map the profile page",
  "Add the avatar_url column",
  "Create the avatars storage bucket",
  "Build the upload endpoint",
  "Check file type and size",
  "Resize to three sizes",
  "Strip location data from photos",
  "Add the crop and preview dialog",
  "Show photos in comments",
  "Show photos in the menu",
  "Fall back to initials",
  "Delete old photos on replace",
  "Write upload tests",
  "Test on a slow phone network",
  "Browser-check the profile page",
  "Open the pull request",
]

const CHECKS = ["Tests", "Browser", "CI"]

const PREVIEW = [
  ["avatar-512.webp", "profile", "38 KB"],
  ["avatar-128.webp", "comments", "9 KB"],
  ["avatar-32.webp", "menu", "2 KB"],
]

const ROW = 36 // px, matches h-9
const MIN_ROWS = 10 // rows in view at the list's minimum height, h-[22.5rem]

type Phase = "typing" | "running" | "checks" | "ready" | "merged"

/** Drives the demo: prompt types out, agents work through the list, checks go green, then merge. */
function useDemo(active: boolean, reduce: boolean) {
  const [typed, setTyped] = useState(0)
  const [tick, setTick] = useState(0)
  const [checks, setChecks] = useState(0)
  const [phase, setPhase] = useState<Phase>("typing")

  useEffect(() => {
    if (reduce || !active) return
    let t: ReturnType<typeof setTimeout>
    const step = () => {
      if (phase === "typing") {
        if (typed < PROMPT.length)
          t = setTimeout(() => setTyped((n) => n + 1), 20)
        else t = setTimeout(() => setPhase("running"), 200)
      } else if (phase === "running") {
        if (tick < TASKS.length + 3)
          t = setTimeout(() => setTick((n) => n + 1), 150)
        else t = setTimeout(() => setPhase("checks"), 150)
      } else if (phase === "checks") {
        if (checks < CHECKS.length)
          t = setTimeout(() => setChecks((n) => n + 1), 220)
        else t = setTimeout(() => setPhase("ready"), 150)
      } else if (phase === "ready") {
        t = setTimeout(() => setPhase("merged"), 900)
      } else {
        t = setTimeout(() => {
          setTyped(0)
          setTick(0)
          setChecks(0)
          setPhase("typing")
        }, 2200)
      }
    }
    step()
    return () => clearTimeout(t)
  }, [active, reduce, phase, typed, tick, checks])

  // Reduced motion: show the finished state, no loop.
  if (reduce) {
    return {
      typed: PROMPT.length,
      started: TASKS.length,
      done: TASKS.length,
      checks: CHECKS.length,
      phase: "ready" as Phase,
    }
  }

  // First ticks spin up the fleet; afterwards one agent finishes and the next starts each tick (up to six at once).
  const started = Math.min(TASKS.length, tick * 2)
  const done = Math.max(0, Math.min(TASKS.length, tick - 3))
  return { typed, started, done, checks, phase }
}

export function Workflow() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15 })
  const reduce = useStill()
  const { typed, started, done, checks, phase } = useDemo(inView, reduce)
  const running = Math.max(0, started - done)
  // On wide screens the list grows to fill its card, so count the rows that actually fit.
  const listRef = useRef<HTMLDivElement>(null)
  const [rows, setRows] = useState(MIN_ROWS)
  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) =>
      setRows(Math.max(1, Math.floor(e.contentRect.height / ROW)))
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const offset = Math.max(0, Math.min(done - 2, TASKS.length - rows)) * ROW
  const prOpen = phase === "checks" || phase === "ready" || phase === "merged"

  return (
    <section
      id="redhorse"
      aria-labelledby="redhorse-title"
      className="scroll-mt-24 py-16 md:py-20"
    >
      <Kicker>Agents</Kicker>
      <h2
        id="redhorse-title"
        className="mt-5 max-w-4xl reveal font-display text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground/40 sm:text-[2.75rem] lg:text-5xl"
      >
        <span className="text-foreground">One prompt in.</span>{" "}
        <br className="max-sm:hidden" />A green pull request out.
      </h2>
      <p className="sr-only">
        Example: a request to add profile photo uploads is split across sixteen
        agents working in parallel, and comes back as one pull request with
        passing tests, a browser check, CI, and a live preview.
      </p>

      <div
        ref={ref}
        aria-hidden="true"
        className="mt-10 grid reveal gap-3 md:mt-14 lg:grid-cols-[1fr_1.25fr_1fr]"
      >
        {/* ---------- Input ---------- */}
        <div className="grid content-start gap-3">
          <Panel label="Input" title="The tools you already use">
            <ul className="flex flex-wrap gap-1.5">
              {TOOLS.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-foreground/5 px-2 py-1 font-mono text-xs text-foreground/80 ring-1 ring-foreground/8"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel label="Input" title="Describe it anywhere">
            <div className="rounded-lg bg-background p-3 ring-1 ring-foreground/10">
              <p className="min-h-[2.75rem] text-[15px] leading-snug text-foreground">
                {PROMPT.slice(0, typed)}
                <span
                  data-loop
                  className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-[caret_1s_steps(1)_infinite] bg-brand"
                />
              </p>
              <div className="mt-3 flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
                <span className="min-w-0 truncate">
                  CLI · web · desktop · iOS · Slack
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-md px-2 py-0.5",
                    typed === PROMPT.length
                      ? "bg-brand text-primary-foreground"
                      : "bg-foreground/8"
                  )}
                >
                  Send
                </span>
              </div>
            </div>
          </Panel>
        </div>

        {/* ---------- Orchestrator ----------
            On wide screens the card fills its cell absolutely, so the side columns set the row height
            and the task list stretches to fill the card instead of the card growing to fit the list. */}
        <div className="relative lg:min-h-[30rem]">
          <div
            className={cn(
              "relative flex flex-col overflow-hidden rounded-2xl p-5 lg:absolute lg:inset-0",
              glassWarm
            )}
          >
            <Holo />
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <p className="text-[15px] font-medium">
                  Add profile photo uploads
                </p>
                <p className="flex items-center gap-2 font-mono text-xs whitespace-nowrap text-foreground/80">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      running ? "animate-pulse bg-brand" : "bg-foreground/30"
                    )}
                  />
                  Orchestrator · {running} running
                </p>
              </div>

              <div
                ref={listRef}
                className="relative mt-4 h-[22.5rem] overflow-hidden rounded-xl bg-background mask-y-from-90% ring-1 ring-foreground/8 lg:h-0 lg:min-h-[22.5rem] lg:flex-1"
              >
                <ol
                  className="transition-transform duration-200 ease-out"
                  style={{ transform: `translateY(-${offset}px)` }}
                >
                  {TASKS.map((task, i) => {
                    const state =
                      i < done ? "done" : i < started ? "running" : "queued"
                    return (
                      <li
                        key={task}
                        className="flex h-9 items-center gap-3 border-b border-foreground/5 px-3 text-[13px]"
                      >
                        <span className="w-5 shrink-0 font-mono text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate transition-opacity duration-300",
                            state === "queued" ? "opacity-40" : "opacity-100"
                          )}
                        >
                          {task}
                        </span>
                        <span className="grid size-4 shrink-0 place-items-center">
                          {state === "done" && (
                            <CheckIcon className="size-3.5 text-success" />
                          )}
                          {state === "running" && (
                            <LoaderCircleIcon className="size-3.5 animate-spin text-brand" />
                          )}
                          {state === "queued" && (
                            <span className="size-1 rounded-full bg-foreground/25" />
                          )}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </div>

              <div className="mt-4">
                <div className="h-1 overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className="h-full origin-left rounded-full bg-brand transition-transform duration-200 ease-out"
                    style={{ transform: `scaleX(${done / TASKS.length})` }}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {done} of {TASKS.length} agents done
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Output ---------- */}
        <div className="grid content-start gap-3">
          <Panel label="Output" title="A green pull request">
            <div
              className={cn(
                "rounded-lg bg-background p-3 ring-1 ring-foreground/10 transition-opacity duration-300",
                prOpen ? "opacity-100" : "opacity-40"
              )}
            >
              <p className="flex items-center gap-2 text-[14px] font-medium">
                {phase === "merged" ? (
                  <GitMergeIcon className="size-4 text-success" />
                ) : (
                  <GitPullRequestIcon className="size-4 text-foreground/70" />
                )}
                Add profile photo uploads
                <span className="font-normal text-muted-foreground">#421</span>
              </p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                +1,186 −74 · profile-photos → main
              </p>
              <ul className="mt-3 space-y-1.5">
                {CHECKS.map((c, i) => {
                  const passed = i < checks
                  return (
                    <li
                      key={c}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="text-foreground/80">{c}</span>
                      {passed ? (
                        <CheckIcon className="size-3.5 text-success" />
                      ) : prOpen ? (
                        <LoaderCircleIcon className="size-3.5 animate-spin text-foreground/40" />
                      ) : (
                        <span className="size-1 rounded-full bg-foreground/25" />
                      )}
                    </li>
                  )
                })}
              </ul>
              <div className="relative mt-3 h-9">
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center gap-2 rounded-md text-[13px] font-medium transition-opacity duration-300",
                    "bg-success text-white",
                    phase === "ready" ? "opacity-100" : "opacity-0"
                  )}
                >
                  <GitMergeIcon className="size-4" /> Squash and merge
                </span>
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center gap-2 rounded-md bg-foreground/6 text-[13px] text-muted-foreground transition-opacity duration-300",
                    phase === "ready" || phase === "merged"
                      ? "opacity-0"
                      : "opacity-100"
                  )}
                >
                  <GitMergeIcon className="size-4" /> Squash and merge
                </span>
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center gap-2 rounded-md bg-success/10 text-[13px] font-medium text-success ring-1 ring-success/30 transition-opacity duration-300",
                    phase === "merged" ? "opacity-100" : "opacity-0"
                  )}
                >
                  <GitMergeIcon className="size-4" /> Merged
                </span>
              </div>
            </div>
          </Panel>

          <Panel label="Output" title="A preview of every change">
            <div className="overflow-hidden rounded-lg bg-background ring-1 ring-foreground/10">
              <div className="flex items-center gap-1.5 border-b border-foreground/8 px-3 py-2">
                <span className="size-1.5 rounded-full bg-foreground/20" />
                <span className="size-1.5 rounded-full bg-foreground/20" />
                <span className="size-1.5 rounded-full bg-foreground/20" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  pr-421.preview.your-team.dev
                </span>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full bg-brand text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-300",
                      prOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"
                    )}
                  >
                    DK
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium">Dóra Kovács</p>
                    <p className="text-xs text-muted-foreground">
                      Change photo · Remove
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {PREVIEW.map((row, i) => (
                    <li
                      key={row[0]}
                      className={cn(
                        "grid grid-cols-[1fr_auto_auto] items-center gap-3 font-mono text-xs transition-[opacity,transform] duration-300",
                        prOpen
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1 opacity-0"
                      )}
                      style={{
                        transitionDelay: prOpen ? `${i * 60 + 80}ms` : "0ms",
                      }}
                    >
                      <span className="truncate text-foreground/80">
                        {row[0]}
                      </span>
                      <span className="text-muted-foreground">{row[1]}</span>
                      <span className="text-foreground/80">{row[2]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </section>
  )
}

function Panel({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
      <p className="font-mono text-xs text-muted-foreground">
        <span className="text-foreground">{label}</span> · {title}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  )
}
