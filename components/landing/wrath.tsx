import { CheckIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kicker, TwoTone } from "./bits"
import { WrathCard } from "./wrath-card"
import { WrathConsole } from "./wrath-console"

const history = [
  { run: "run 140", deploy: "a1c09e", ok: true },
  { run: "run 141", deploy: "b72f3d", ok: true },
  { run: "run 142", deploy: "c4e8a0", ok: false },
]

/** The glass Wrath card beside a live run, then a caught regression. */
export function Wrath() {
  return (
    <section
      id="wrath"
      aria-labelledby="wrath-title"
      className="scroll-mt-24 py-16 md:py-20"
    >
      <Kicker>Wrath</Kicker>
      <TwoTone
        id="wrath-title"
        className="mt-5"
        lead="It attacks your live app."
        rest="The way a real hacker would."
      />

      <div className="mt-10 grid reveal gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch lg:gap-8">
        <WrathCard />
        <WrathConsole />
      </div>

      {/* A regression, caught */}
      <div className="mt-6 grid reveal gap-6 rounded-2xl bg-white p-6 ring-1 ring-foreground/10 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-10">
        <div>
          <h3 className="text-lg font-medium">
            Every run is diffed against the last
          </h3>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">
            A regression is caught on deploy: a check that breaks is flagged the
            moment it does.
          </p>
        </div>
        <div className="rounded-xl bg-foreground/[0.025] p-4 ring-1 ring-foreground/8">
          <p className="font-mono text-[13px]">authz.idor</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Cross-user access to /api/users
          </p>
          <ol className="mt-4 space-y-2">
            {history.map((h) => (
              <li
                key={h.run}
                className="flex items-center gap-3 font-mono text-xs"
              >
                <span
                  className={cn(
                    "grid size-5 place-items-center rounded-full",
                    h.ok ? "bg-success/10 text-success" : "bg-red/10 text-red"
                  )}
                >
                  {h.ok ? (
                    <CheckIcon className="size-3" />
                  ) : (
                    <XIcon className="size-3" />
                  )}
                </span>
                <span className="text-foreground/80">{h.run}</span>
                <span className="text-muted-foreground">deploy {h.deploy}</span>
                <span
                  className={cn("ml-auto", h.ok ? "text-success" : "text-red")}
                >
                  {h.ok ? "pass" : "regressed"}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
