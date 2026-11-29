"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"

import { cn } from "@/lib/utils"
import { useStill } from "./use-still"

type Result = "pass" | "high" | "medium"

const RUN: { id: string; probe: string; result: Result; finding?: string }[] = [
  {
    id: "inject.sqli",
    probe: "POST /login  email=' OR 1=1 --",
    result: "pass",
  },
  {
    id: "authz.idor",
    probe: "GET /api/users/1042/photo as user B",
    result: "high",
    finding: "user B read user A's photo",
  },
  {
    id: "secrets.leak",
    probe: "scanning bundles for sk_live_, AKIA…",
    result: "pass",
  },
  {
    id: "headers.csp",
    probe: "inspecting CSP and Set-Cookie flags",
    result: "pass",
  },
  {
    id: "a11y.contrast",
    probe: "measuring text contrast on /settings",
    result: "medium",
    finding: '"Change photo" 3.1:1, needs 4.5:1',
  },
  {
    id: "journeys.signup",
    probe: "sign up → verify → edit profile",
    result: "pass",
  },
  {
    id: "mobile.targets",
    probe: "390 px viewport, tapping every control",
    result: "pass",
  },
]

const STEP_MS = 700
/** Steps after the last check before the run starts over. */
const HOLD_STEPS = 7
const LAST = RUN.length + 1 + HOLD_STEPS

const findings = RUN.filter((r) => r.result !== "pass").length

const ember = "text-red"

/**
 * A Wrath run against a staging URL, played step by step while in view: each check goes
 * queued → probing → result. Under reduced motion it shows the finished run.
 */
export function WrathConsole({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useStill()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const t = setInterval(
      () => setStep((s) => (s >= LAST ? 0 : s + 1)),
      STEP_MS
    )
    return () => clearInterval(t)
  }, [inView, reduce])

  const s = reduce ? LAST : step
  const done = Math.min(Math.max(s - 1, 0), RUN.length)
  const finished = s > RUN.length

  return (
    <figure
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-white ring-1 ring-foreground/10",
        className
      )}
    >
      <figcaption className="sr-only">
        Example Wrath run against a staging site: SQL injection, secret leaks,
        security headers, the sign-up journey and mobile tap targets pass; one
        user reading another user&apos;s photo is a high finding, and low text
        contrast on the Change photo button is a medium finding.
      </figcaption>
      <div aria-hidden="true">
        <div className="flex items-center gap-1.5 border-b border-foreground/10 px-4 py-2.5">
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="ml-3 font-mono text-[11px] text-muted-foreground">
            wrath · live run
          </span>
          <span
            className={cn(
              "ml-auto flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase ring-1 transition-colors",
              finished
                ? "text-muted-foreground ring-foreground/15"
                : cn("bg-red/10 ring-red/25", ember)
            )}
          >
            <span
              data-loop
              className={cn(
                "size-1.5 rounded-full",
                finished ? "bg-foreground/30" : "animate-pulse bg-red"
              )}
            />
            {finished ? "report ready" : "attacking"}
          </span>
        </div>

        {/* Progress across the defined checks */}
        <div className="h-0.5 bg-foreground/6">
          <div
            className="h-full origin-left bg-red shadow-[0_0_8px_var(--red)] transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${done / RUN.length})` }}
          />
        </div>

        <div className="space-y-1 px-4 py-4 font-mono text-[11px] leading-relaxed text-foreground/80 sm:text-xs">
          <p className="break-words">
            <span className="text-muted-foreground">$ </span>
            wrath run{" "}
            <span className="text-foreground">
              https://staging.example.com
            </span>{" "}
            <span className="whitespace-nowrap text-muted-foreground">
              --suite security,ux
            </span>
          </p>
          <p className="pb-2 text-muted-foreground">
            crawled 14 routes and 6 forms · running {RUN.length} checks
          </p>

          <ol className="space-y-1">
            {RUN.map((r, i) => {
              const state =
                i < done
                  ? "done"
                  : i === done && !finished && s > 0
                    ? "run"
                    : "queued"
              const bad = r.result !== "pass"
              return (
                <li key={r.id} className="min-h-[1.6em]">
                  <div className="flex items-baseline gap-2">
                    <span
                      className={cn(
                        "w-3 shrink-0 text-center",
                        state === "queued" && "text-foreground/20",
                        state === "run" && "text-red",
                        state === "done" && (bad ? ember : "text-success")
                      )}
                    >
                      {state === "queued" ? (
                        "·"
                      ) : state === "run" ? (
                        <Spinner />
                      ) : bad ? (
                        "✕"
                      ) : (
                        "✓"
                      )}
                    </span>
                    <span
                      className={cn(
                        "w-[7rem] shrink-0 sm:w-[9.5rem]",
                        state === "queued"
                          ? "text-foreground/25"
                          : "text-foreground"
                      )}
                    >
                      {r.id}
                    </span>
                    {state === "run" && (
                      <span className={cn("min-w-0 truncate", ember)}>
                        {r.probe}
                      </span>
                    )}
                    {state === "done" && (
                      <span
                        className={cn(
                          "min-w-0",
                          bad ? ember : "text-muted-foreground"
                        )}
                      >
                        {bad ? (
                          <>
                            <span className="mr-2 rounded bg-red px-1.5 py-px text-[10px] tracking-wide text-white uppercase">
                              {r.result}
                            </span>
                            <span className="max-sm:block max-sm:pt-0.5">
                              {r.finding}
                            </span>
                          </>
                        ) : (
                          "pass"
                        )}
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>

          <p
            className={cn(
              "mt-3 border-t border-foreground/10 pt-3 transition-opacity duration-300",
              finished ? "opacity-100" : "opacity-0"
            )}
          >
            <span className={ember}>{findings} findings</span>
            <span className="text-muted-foreground">
              {" "}
              · {RUN.length - findings} passed · report ready
            </span>
          </p>
        </div>
      </div>
    </figure>
  )
}

/** Quarter-arc spinner, spun with CSS. */
function Spinner() {
  return (
    <span
      data-loop
      className="inline-block animate-spin [animation-duration:0.8s]"
    >
      ◜
    </span>
  )
}
