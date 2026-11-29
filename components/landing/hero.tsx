"use client"

import { AnimatedGroup } from "@/components/motion-primitives/animated-group"
import { cn } from "@/lib/utils"
import { Dashboard } from "./dashboard"
import { container } from "./glass"
import { NotifyForm } from "./notify-form"
import { Typewriter } from "./typewriter"

const intro = [
  "Redhorse is a cloud-first orchestration platform that runs fleets of AI coding agents in parallel, each in an isolated sandbox. Agents check their work in a real browser and return pull requests with tests, screenshots and logs, and teams can steer them from the CLI, web, desktop or our iOS app.",
  "The problem: companies want to put coding agents to work, but an agent with access to code, secrets and tools is a new attack surface. A single prompt injection in an issue, README or web page can make an agent leak credentials or run commands nobody approved. At the core of Redhorse is a high-performance security runtime that mitigates data exfiltration and unauthorized tool invocation, enforcing security invariants through deterministic policy evaluation at the transport layer. It can run in the customer's own cloud.",
  "On top of the platform we are building Wrath, which runs cybersecurity and UI/UX audits against live systems using a defined set of checks, so teams catch vulnerabilities and usability issues before their users do.",
  "Fast, secure, and just better to work with.",
]

// The middle paragraphs are quieter; the first and the closing line are full ink. Wrath stays in ink where it is introduced.
const marks = {
  Wrath: "text-foreground",
}

const quietMiddle = (i: number) =>
  i === 0 || i === intro.length - 1 ? undefined : "text-foreground/55"

/** A small label, the typed introduction as the main element, the signup, then a framed product screen. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-20 pb-16 lg:pb-20">
      <div className={container}>
        {/* Below lg the waitlist field moves above the long intro so it stays on the first screen */}
        <div className="mx-auto flex max-w-3xl flex-col">
          <AnimatedGroup className="border-b border-foreground/10 pb-4">
            <h1
              id="hero-title"
              className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase"
            >
              Redhorse
            </h1>
          </AnimatedGroup>

          <Typewriter
            paragraphs={intro}
            marks={marks}
            paragraphClassName={quietMiddle}
            startDelay={0.25}
            className="mt-6 font-display text-base leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-foreground max-lg:order-3 sm:text-lg lg:mt-7 lg:text-[1.1875rem] lg:leading-[1.5]"
          />

          <AnimatedGroup
            delay={0.3}
            className="mt-6 max-lg:order-2 lg:mt-7 lg:border-t lg:border-foreground/10 lg:pt-5"
          >
            <div className="w-full max-w-md">
              <NotifyForm />
            </div>
          </AnimatedGroup>
        </div>

        {/* The screen: a framed window over a soft field instead of a stock photo */}
        <AnimatedGroup delay={0.4} className="mt-12 lg:mt-16">
          <figure className="relative overflow-hidden rounded-3xl px-3 pt-3 max-lg:-mx-2 md:px-6 md:pt-6 lg:px-8 lg:pt-8">
            <figcaption className="sr-only">
              Product preview: a Redhorse thread with six agents working in
              parallel, one waiting for approval.
            </figcaption>
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl"
              style={{
                background:
                  "radial-gradient(70% 90% at 15% 0%, oklch(0.45 0.17 25 / 0.14), transparent 70%), oklch(0.955 0 0)",
              }}
            />
            <div
              className={cn(
                "relative z-10 rounded-t-2xl bg-white p-1.5 shadow-[0_30px_60px_-30px_oklch(0_0_0/0.25)] ring-1 ring-foreground/10",
                "before:pointer-events-none before:absolute before:-inset-px before:z-10 before:size-56 before:rounded-tl-2xl before:border-t before:border-l before:border-foreground/15 before:mask-radial-[100%_60%] before:mask-radial-from-65% before:mask-radial-at-top-left"
              )}
            >
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 px-3 py-2"
              >
                <span className="size-2 rounded-full bg-foreground/15" />
                <span className="size-2 rounded-full bg-foreground/15" />
                <span className="size-2 rounded-full bg-foreground/15" />
                <span className="mx-auto font-mono text-[11px] text-muted-foreground">
                  your-team.redhorse.sh
                </span>
                <span className="rounded-full bg-foreground/8 px-2 py-0.5 font-mono text-[10px] text-foreground/70 ring-1 ring-foreground/10">
                  Product preview
                </span>
              </div>
              <div className="rounded-t-xl bg-white ring-1 ring-foreground/8">
                <Dashboard />
              </div>
            </div>
          </figure>
        </AnimatedGroup>
      </div>
    </section>
  )
}
