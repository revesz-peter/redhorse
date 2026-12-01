"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useInView,
} from "motion/react"

import { cn } from "@/lib/utils"
import { Kicker, TwoTone } from "./bits"
import { field, panel, tile } from "./glass"
import { useStill } from "./use-still"

type Verdict = "allow" | "hold" | "deny"

const PACKETS: { call: string; verdict: Verdict; result: string }[] = [
  { call: "read src/profile.tsx", verdict: "allow", result: "file read" },
  { call: "npm test", verdict: "allow", result: "ran in sandbox" },
  { call: "POST pastebin $SECRET", verdict: "deny", result: "never sent" },
  { call: "make bucket public", verdict: "hold", result: "waiting for you" },
  { call: "npm install sharp", verdict: "allow", result: "installed" },
  { call: "git push --force main", verdict: "deny", result: "never sent" },
]

const VISIBLE = 4
const EVERY_MS = 1500

// Timeline of one call, in seconds after it appears.
const AT = { wireIn: 0.22, gate: 0.6, wireOut: 0.78, result: 1.02 }

const points = [
  ["Transport-layer interposition", "Between the agent and every tool."],
  ["Deterministic policy", "Fixed rules, no LLM in the loop."],
  ["Strictly framed execution", "Tool, arguments and destination checked."],
]

const chip: Record<Verdict, string> = {
  allow: "bg-success/12 text-success",
  hold: "bg-foreground text-background",
  deny: "bg-red/10 text-red",
}

const burst: Record<Verdict, string> = {
  allow: "ring-success/60",
  hold: "ring-foreground/50",
  deny: "ring-red/70",
}

const cols =
  "grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)]"

const packetAt = (id: number) =>
  PACKETS[((id % PACKETS.length) + PACKETS.length) % PACKETS.length]

/** How many of the first `n` calls got each verdict. */
function tally(n: number) {
  const out: Record<Verdict, number> = { allow: 0, hold: 0, deny: 0 }
  for (let i = 0; i < n; i++) out[packetAt(i).verdict]++
  return out
}

/** The security runtime: one animated gate. Calls travel from the agent, get a verdict, and only allowed ones go through. */
export function Runtime() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useStill()
  const [count, setCount] = useState(VISIBLE)

  useEffect(() => {
    if (reduce || !inView) return
    const t = setInterval(() => setCount((n) => n + 1), EVERY_MS)
    return () => clearInterval(t)
  }, [inView, reduce])

  const ids = Array.from({ length: VISIBLE }, (_, i) => count - VISIBLE + i)
  const latest = packetAt(count - 1)
  const totals = tally(count)

  return (
    <section
      id="runtime"
      aria-labelledby="runtime-title"
      className="scroll-mt-20 py-12 md:py-16"
    >
      <Kicker>Security runtime</Kicker>
      <TwoTone
        id="runtime-title"
        className="mt-5"
        lead="Every call goes through the gate."
        rest="Only allowed ones get out."
      />

      {/* Feature card: the explanation on the left, the gate as a product window on the right */}
      <div
        className={cn(
          tile,
          "mt-8 grid reveal grid-cols-1 gap-6 p-4 sm:p-6 md:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-center lg:gap-10"
        )}
      >
        <div className="lg:px-2">
          <p className="max-w-md text-[1.0625rem] leading-snug tracking-[-0.005em] text-pretty text-muted-foreground sm:text-lg sm:leading-snug">
            The runtime sits at the transport layer between the agent and its
            tools and network. A prompt injection can fool the agent, but it
            can&apos;t talk its way past fixed rules: secrets stay in, and
            unapproved tools never run.
          </p>
          {/* Every row the same shape: index, then a title over its one-line explanation */}
          <ol className="mt-8 max-w-md divide-y divide-foreground/10 border-t border-foreground/10">
            {points.map(([title, text], i) => (
              <li
                key={title}
                className="grid grid-cols-[2rem_minmax(0,1fr)] py-3.5"
              >
                <span className="pt-0.5 font-mono text-xs text-red">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[15px] leading-snug text-foreground">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className={cn(field, "lg:p-8")}>
          <figure
            ref={ref}
            className={cn(panel, "relative overflow-hidden p-4 sm:p-6")}
          >
            <figcaption className="sr-only">
              Example: reading a file, running tests and installing a package
              are allowed; making a storage bucket public is held for approval;
              sending a secret to pastebin and force-pushing to main are denied.
            </figcaption>
            <LazyMotion features={domAnimation}>
              <div aria-hidden="true">
                <div
                  className={cn(
                    "grid items-center border-b border-foreground/10 pb-3 font-mono text-[11px] text-muted-foreground sm:text-xs",
                    cols
                  )}
                >
                  <span className="pr-3 text-right">agent</span>
                  <span className="relative justify-self-center">
                    <span className="relative z-10 flex items-center gap-1.5 rounded-full bg-foreground px-2.5 py-1 text-background">
                      <span
                        data-loop
                        className="size-1.5 animate-pulse rounded-full bg-success"
                      />
                      gate
                    </span>
                    {/* The gate itself flashes when it denies something */}
                    {!reduce && latest.verdict === "deny" && (
                      <m.span
                        key={count}
                        className="absolute inset-0 rounded-full ring-2 ring-red/70"
                        initial={{ scale: 1, opacity: 0 }}
                        animate={{ scale: [1, 1.35], opacity: [0, 0.9, 0] }}
                        transition={{ delay: AT.gate, duration: 0.6 }}
                      />
                    )}
                  </span>
                  <span className="pl-3">tools · internet</span>
                </div>

                <ol className="relative mt-3 h-[17rem] overflow-hidden sm:h-[15rem]">
                  {/* Gate line, with a slow scan running down it */}
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 overflow-hidden bg-foreground/12">
                    <span
                      data-loop
                      className="absolute inset-0 animate-[gate-scan_2.4s_linear_infinite] bg-linear-to-b from-transparent via-foreground/50 to-transparent motion-reduce:hidden"
                    />
                  </span>
                  <AnimatePresence initial={false} mode="popLayout">
                    {ids.map((id) => (
                      <Packet key={id} id={id} still={reduce} />
                    ))}
                  </AnimatePresence>
                </ol>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-foreground/10 pt-3 font-mono text-[11px] text-muted-foreground sm:text-xs">
                  <span>
                    calls checked <Count value={count} still={reduce} />
                  </span>
                  <span className="flex gap-4">
                    <span>
                      <span className="text-success">allowed</span>{" "}
                      <Count value={totals.allow} still={reduce} />
                    </span>
                    <span>
                      <span className="text-foreground">held</span>{" "}
                      <Count value={totals.hold} still={reduce} />
                    </span>
                    <span>
                      <span className="text-red">denied</span>{" "}
                      <Count value={totals.deny} still={reduce} />
                    </span>
                  </span>
                </div>
              </div>
            </LazyMotion>
          </figure>
        </div>
      </div>
    </section>
  )
}

/** A number that rolls in when it changes. */
function Count({ value, still }: { value: number; still: boolean }) {
  return (
    <span className="relative inline-flex overflow-hidden align-bottom text-foreground tabular-nums">
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          key={value}
          initial={still ? false : { y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ delay: still ? 0 : AT.gate, duration: 0.25 }}
        >
          {value}
        </m.span>
      </AnimatePresence>
    </span>
  )
}

/** A wire that draws itself, with a packet dot riding along it once. */
function Wire({
  delay,
  still,
  dashed,
  className,
}: {
  delay: number
  still: boolean
  dashed?: boolean
  className?: string
}) {
  return (
    <span className={cn("relative h-px w-2 shrink-0 sm:w-6", className)}>
      <m.span
        className={cn(
          "absolute inset-0",
          dashed
            ? "bg-[repeating-linear-gradient(90deg,currentColor_0_3px,transparent_3px_6px)]"
            : "bg-current"
        )}
        style={{ originX: 0 }}
        initial={still ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={still ? { duration: 0 } : { delay, duration: 0.28 }}
      />
      {!still && (
        <m.span
          className="absolute inset-y-0 left-0 w-full"
          initial={{ x: "-100%", opacity: 1 }}
          animate={{ x: "0%", opacity: [1, 1, 0] }}
          transition={{ delay, duration: 0.32, ease: "easeIn" }}
        >
          <span className="absolute top-1/2 right-0 size-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_6px_currentColor]" />
        </m.span>
      )}
    </span>
  )
}

function Packet({ id, still }: { id: number; still: boolean }) {
  const p = packetAt(id)
  const deny = p.verdict === "deny"
  const t = (delay: number, duration = 0.22) =>
    still ? { duration: 0 } : { delay, duration, ease: "easeOut" as const }

  return (
    <m.li
      layout={!still}
      initial={still ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.2 }}
      className={cn("grid h-[4.25rem] items-center sm:h-[3.75rem]", cols)}
    >
      {/* Agent side: the call slides in and is wired to the gate */}
      <span className="flex min-w-0 items-center justify-end">
        <m.span
          initial={still ? false : { x: -32, opacity: 0 }}
          animate={
            deny && !still
              ? {
                  x: [-32, 0, 0, 5, -4, 2, 0],
                  opacity: [0, 1, 1, 1, 1, 1, 0.5],
                }
              : { x: 0, opacity: 1 }
          }
          transition={
            still
              ? { duration: 0 }
              : deny
                ? { duration: 1.0, times: [0, 0.25, 0.6, 0.7, 0.8, 0.9, 1] }
                : { duration: 0.3, ease: "easeOut" }
          }
          className={cn(
            "relative max-w-full rounded-md bg-foreground/[0.04] px-1.5 py-1 text-right font-mono text-[11px] leading-tight [overflow-wrap:anywhere] ring-1 ring-foreground/10 sm:px-2 sm:text-xs",
            deny && "line-through decoration-red/50"
          )}
        >
          {p.call}
        </m.span>
        <span className="relative">
          <Wire
            delay={AT.wireIn}
            still={still}
            className="text-foreground/30"
          />
          {deny && (
            <m.span
              className="absolute inset-0 bg-red"
              initial={still ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={t(AT.gate, 0.15)}
            />
          )}
        </span>
      </span>

      {/* The gate: verdict pops with a ring burst */}
      <span className="relative z-10 justify-self-center rounded-full bg-panel">
        <m.span
          initial={still ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: still ? 1 : [0.6, 1.12, 1] }}
          transition={t(AT.gate, 0.32)}
          className={cn(
            "relative block rounded-full px-2 py-0.5 font-mono text-[11px] font-medium sm:text-xs",
            chip[p.verdict]
          )}
        >
          {p.verdict}
          {!still && (
            <m.span
              className={cn(
                "absolute inset-0 rounded-full ring-2",
                burst[p.verdict]
              )}
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: [1, 1.7], opacity: [0.9, 0] }}
              transition={{ delay: AT.gate, duration: 0.55 }}
            />
          )}
        </m.span>
      </span>

      {/* Tool side: allowed calls continue, held ones wait, denied ones stop here */}
      <span className="flex min-w-0 items-center gap-1.5">
        {p.verdict === "allow" && (
          <Wire delay={AT.wireOut} still={still} className="text-success" />
        )}
        {p.verdict === "hold" && (
          <Wire
            delay={AT.wireOut}
            still={still}
            dashed
            className="text-foreground/40"
          />
        )}
        {deny && <span className="w-2 shrink-0 sm:w-6" />}
        <m.span
          initial={still ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={t(AT.result, 0.3)}
          className={cn(
            "flex min-w-0 items-center gap-1.5 font-mono text-[11px] leading-tight sm:text-xs",
            p.verdict === "allow" && "text-foreground",
            p.verdict === "hold" && "text-muted-foreground",
            deny && "text-red"
          )}
        >
          {p.verdict === "hold" && (
            <span
              data-loop
              className="size-1.5 shrink-0 animate-pulse rounded-full bg-foreground"
            />
          )}
          {deny ? `✕ ${p.result}` : p.result}
        </m.span>
      </span>
    </m.li>
  )
}
