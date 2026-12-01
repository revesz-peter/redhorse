"use client"

import { AnimatedGroup } from "@/components/motion-primitives/animated-group"
import { cn } from "@/lib/utils"
import { Dashboard } from "./dashboard"
import { container, field, panel } from "./glass"
import { NotifyForm } from "./notify-form"
import { Typewriter } from "./typewriter"

const intro = [
  "Redhorse is a cloud-first orchestration platform that runs fleets of AI coding agents in parallel, each in an isolated sandbox.",
  "The problem: AI agents let small teams ship faster than ever, but no one checks what they ship, few can afford a security expert, and NIS2 and customer contracts now demand proof of security.",
  "At the core of Redhorse is a high-performance security runtime that mitigates data exfiltration and unauthorized tool invocation, enforcing security invariants through deterministic policy evaluation at the transport layer. It can run in the customer's own cloud.",
  "On top of it, we're building Wrath, which audits live systems for security and UI/UX issues, from common break-in attempts to the latest breaches and compromised code, so every release gets checked before it reaches users.",
  "Fast, secure, and just better to work with.",
]

// The middle paragraphs are quieter; the first and the closing line are full ink. Wrath stays in ink where it is introduced.
const marks = {
  Wrath: "text-foreground",
}

const quietMiddle = (i: number) =>
  i === 0 || i === intro.length - 1 ? undefined : "text-foreground/55"

/** The typed introduction, left-aligned at reading width, the signup, then a product window on a painted field. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="pt-12 pb-10 md:pt-20 md:pb-14"
    >
      <div className={container}>
        {/* Below lg the waitlist field moves above the long intro so it stays on the first screen */}
        <div className="flex max-w-[46rem] flex-col">
          <h1 id="hero-title" className="sr-only">
            Redhorse
          </h1>

          <Typewriter
            paragraphs={intro}
            marks={marks}
            paragraphClassName={quietMiddle}
            startDelay={0.25}
            className="font-display text-lg leading-[1.45] font-normal tracking-[-0.005em] text-pretty text-foreground max-lg:order-3 max-lg:mt-8 md:text-[1.375rem] md:leading-[1.36] md:tracking-[-0.01em]"
          />

          <AnimatedGroup delay={0.3} className="max-lg:order-2 lg:mt-9">
            <div className="w-full max-w-md">
              <NotifyForm inputId="hero-email" />
            </div>
          </AnimatedGroup>
        </div>

        {/* The screen: a framed window floating on a painted field instead of a stock wallpaper */}
        <AnimatedGroup delay={0.4} className="mt-12 lg:mt-16">
          <figure className={cn(field, "relative max-sm:-mx-2 lg:p-14")}>
            <figcaption className="sr-only">
              Product preview: a Redhorse thread with six agents working in
              parallel, one waiting for approval.
            </figcaption>
            <div className={cn(panel, "relative overflow-hidden")}>
              <div
                aria-hidden="true"
                className="relative flex h-8 items-center gap-1.5 border-b border-foreground/10 px-3"
              >
                <span className="size-2 rounded-full bg-foreground/15" />
                <span className="size-2 rounded-full bg-foreground/15" />
                <span className="size-2 rounded-full bg-foreground/15" />
                <span className="absolute left-1/2 -translate-x-1/2 truncate font-mono text-[11px] text-muted-foreground max-sm:hidden">
                  your-team.redhorse.sh
                </span>
                <span className="ml-auto rounded-full bg-foreground/8 px-2 py-0.5 font-mono text-[10px] text-foreground/70 ring-1 ring-foreground/10">
                  Product preview
                </span>
              </div>
              <Dashboard />
            </div>
          </figure>
        </AnimatedGroup>
      </div>
    </section>
  )
}
