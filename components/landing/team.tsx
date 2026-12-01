"use client"

import type { ReactNode } from "react"
import { m, LazyMotion, domAnimation, type Variants } from "motion/react"
import { GitPullRequestIcon, HashIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kicker, TwoTone } from "./bits"
import { tile } from "./glass"
import { Phone } from "./phone"

const card = cn(
  tile,
  "relative flex min-w-0 reveal flex-col overflow-hidden p-5 sm:p-7"
)

/** Product surface inside a tile: lighter, rounded like a window, no drop. */
const inset = "rounded-[10px] bg-panel ring-1 ring-foreground/8"

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

/** Messages appear one after another once the card scrolls into view. */
function Sequence({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <m.ol
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </m.ol>
  )
}

function Msg({
  who,
  time,
  bot,
  tag,
  children,
}: {
  who: string
  time: string
  bot?: boolean
  tag?: string
  children: ReactNode
}) {
  return (
    <m.li variants={item} className="flex gap-3">
      <span
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-md font-mono text-xs",
          bot
            ? "bg-brand text-primary-foreground"
            : "bg-foreground/10 text-foreground/80"
        )}
      >
        {bot ? <span className="font-pixel text-sm">r</span> : who[0]}
      </span>
      <div className="min-w-0">
        <p className="flex items-baseline gap-2 text-[13px]">
          <span className="font-medium">{who}</span>
          <span className="font-mono text-xs text-muted-foreground">
            {time}
          </span>
          {tag && (
            <span className="rounded bg-foreground/8 px-1.5 font-mono text-xs text-foreground">
              {tag}
            </span>
          )}
        </p>
        <div className="mt-0.5 text-[13px] leading-relaxed text-foreground/80">
          {children}
        </div>
      </div>
    </m.li>
  )
}

function CardHead({ title, text }: { title: string; text: string }) {
  return (
    <div className="relative text-[1.0625rem] leading-snug tracking-[-0.005em] text-pretty sm:text-lg sm:leading-snug">
      <h3 className="text-foreground">{title}</h3>
      <p className="text-muted-foreground">{text}</p>
    </div>
  )
}

const threads = [
  {
    title: "Add profile photo uploads",
    meta: "Working · 6 agents",
    repo: "web",
    state: "working",
  },
  {
    title: "Upgrade Tailwind to v4.2",
    meta: "PR #514 ready · +212 −96",
    repo: "web",
    state: "ready",
  },
  {
    title: "Add rate limits to the public API",
    meta: "PR #515 ready · +77 −4",
    repo: "api",
    state: "ready",
  },
  {
    title: "Rebuild search in batches",
    meta: "Working · 9 h",
    repo: "search",
    state: "working",
  },
  {
    title: "Onboarding checklist layout",
    meta: "Waiting on your review",
    repo: "web",
    state: "review",
  },
  {
    title: "Split out the auth module",
    meta: "Queued",
    repo: "api",
    state: "queued",
  },
]

const dot = {
  working: "animate-pulse bg-brand",
  ready: "bg-success",
  review: "bg-foreground/70",
  queued: "bg-foreground/25",
}

export function Team() {
  return (
    <section
      id="teams"
      aria-labelledby="team-title"
      className="scroll-mt-20 py-12 md:py-16"
    >
      <Kicker>Teams</Kicker>
      <TwoTone
        id="team-title"
        className="mt-5"
        lead="Works where your team works."
        rest="Slack, shared threads, your phone."
      />

      <LazyMotion features={domAnimation}>
        <div className="mt-8 grid grid-cols-1 gap-3 md:mt-10 lg:grid-cols-2">
          {/* Slack mention */}
          <article className={card}>
            <CardHead
              title="Starts from a Slack mention"
              text="Mention @redhorse in a thread. It reads the conversation, does the work and replies with the pull request."
            />
            <div aria-hidden="true" className={cn(inset, "mt-6 p-4")}>
              <p className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                <HashIcon className="size-3" /> eng-bugs
              </p>
              <Sequence className="mt-3 space-y-4">
                <Msg who="Dóra" time="09:12">
                  Password reset emails go out twice since yesterday&apos;s
                  deploy.{" "}
                  <span className="font-medium text-foreground">@redhorse</span>{" "}
                  can you look?
                </Msg>
                <Msg who="redhorse" time="09:13" bot>
                  On it. Opened a thread in auth-service.
                </Msg>
                <Msg who="redhorse" time="09:41" bot>
                  Fixed: a retry ran after a successful send. Added a test that
                  it sends once.
                  <span className="mt-2 flex items-center gap-2 rounded-lg bg-background px-3 py-2 ring-1 ring-foreground/10">
                    <GitPullRequestIcon className="size-4 text-success" />
                    <span className="min-w-0 flex-1 truncate text-foreground">
                      Send password reset once
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      #882 · +41 −9
                    </span>
                  </span>
                </Msg>
              </Sequence>
            </div>
          </article>

          {/* Steer together */}
          <article className={card}>
            <CardHead
              title="Steer it together"
              text="Everyone sees the same thread live, and anyone can steer the agent mid-run."
            />
            <div aria-hidden="true" className={cn(inset, "mt-6 p-4")}>
              <p className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span>Speed up the search rebuild</span>
                <span>3 here</span>
              </p>
              <Sequence className="mt-3 space-y-4">
                <Msg who="redhorse" time="10:41" bot>
                  Rebuilding in batches cuts it from 40 to 6 minutes. Adding a
                  progress log now.
                </Msg>
                <Msg who="Máté" time="10:44" tag="steered">
                  Keep the old index live until the new one is ready.
                </Msg>
                <Msg who="redhorse" time="10:45" bot>
                  Done: it swaps over at the end. Running the suite · 186 tests
                </Msg>
                <m.li
                  variants={item}
                  className="flex items-center gap-2 pl-10 text-xs text-muted-foreground"
                >
                  Lena is typing
                  <span className="flex gap-0.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        data-loop
                        className="size-1 animate-[typing_1.2s_ease-in-out_infinite] rounded-full bg-foreground/60"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </span>
                </m.li>
              </Sequence>
            </div>
          </article>

          {/* Overnight */}
          <article className={card}>
            <CardHead
              title="Keeps riding after you log off"
              text="Queue the big jobs at the end of the day. Agents keep working overnight, and you review in the morning."
            />
            <div
              aria-hidden="true"
              className={cn(inset, "mt-6 overflow-hidden")}
            >
              <p className="flex items-center justify-between border-b border-foreground/8 px-4 py-2.5 font-mono text-xs text-muted-foreground">
                <span>Threads</span>
                <span>6</span>
              </p>
              <Sequence className="divide-y divide-foreground/6">
                {threads.map((t) => (
                  <m.li
                    key={t.title}
                    variants={item}
                    className="flex items-center gap-3 px-4 py-2.5"
                  >
                    <span
                      className={cn(
                        "size-1.5 shrink-0 rounded-full",
                        dot[t.state as keyof typeof dot]
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] text-foreground/90">
                        {t.title}
                      </span>
                      <span className="block truncate font-mono text-xs text-muted-foreground">
                        {t.meta}
                      </span>
                    </span>
                    <span className="shrink-0 rounded bg-foreground/6 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
                      {t.repo}
                    </span>
                  </m.li>
                ))}
              </Sequence>
            </div>
          </article>

          {/* iPhone */}
          <article id="ios" className={cn(card, "scroll-mt-20")}>
            <CardHead
              title="Redhorse for iPhone"
              text="Start a task, steer it, approve sensitive steps and merge, from anywhere."
            />
            {/* Whole phone at 80%: a box reserves the scaled size (11.2 × 23.6rem) and the fixed-size
                phone is scaled into it with a transform, which every browser handles the same way. */}
            <div className="mt-6 flex flex-1 items-center justify-center">
              <div className="h-[23.6rem] w-[11.2rem]">
                <Phone className="origin-top-left scale-[0.8]" />
              </div>
            </div>
          </article>
        </div>
      </LazyMotion>
    </section>
  )
}
