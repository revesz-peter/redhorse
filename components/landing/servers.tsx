import type { ReactNode } from "react"
import { ArrowRightIcon, CheckIcon, CloudIcon, ServerIcon } from "lucide-react"

import { AccessButton } from "./access"
import { Kicker, TwoTone } from "./bits"
import { panel, tile } from "./glass"
import { cn } from "@/lib/utils"

const options = [
  {
    icon: CloudIcon,
    title: "Hosted.",
    text: "Sign in and send agents out. A regular cloud orchestrator, nothing to set up.",
  },
  {
    icon: ServerIcon,
    title: "Your own server.",
    text: "Rent a dedicated server from a local hosting provider, in Hungary for example, right from the Redhorse UI. We set it up; only your team runs on it, inside the EU.",
  },
]

/** Deployment: hosted, or a dedicated server rented through the Redhorse UI. */
export function Servers({ map }: { map: ReactNode }) {
  return (
    <section
      id="servers"
      aria-labelledby="servers-title"
      className="scroll-mt-20 py-12 md:py-16"
    >
      <Kicker>Deployment</Kicker>
      <TwoTone
        id="servers-title"
        className="mt-5"
        lead="Run it hosted,"
        rest="or on a server of your own."
      />

      <div
        className={cn(
          tile,
          "mt-8 grid reveal grid-cols-1 overflow-hidden md:mt-10 lg:grid-cols-2"
        )}
      >
        <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:p-12">
          <ul className="grid gap-5">
            {options.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <Icon
                  className="mt-1 size-4 shrink-0 text-red"
                  aria-hidden="true"
                />
                <p className="text-[1.0625rem] leading-snug tracking-[-0.005em] text-muted-foreground sm:text-lg">
                  <span className="text-foreground">{title}</span> {text}
                </p>
              </li>
            ))}
          </ul>
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Same sandboxes, same security runtime, same audit log either way.
            </p>
            <AccessButton size="lg" intent="server" className="mt-6">
              Reserve a server
              <ArrowRightIcon data-icon="inline-end" />
            </AccessButton>
          </div>
        </div>

        {/* Dusk's dotted map with an example of the rent-a-server flow in the Redhorse UI */}
        <div
          aria-hidden="true"
          className="relative flex flex-col justify-center gap-6 border-t border-foreground/10 p-6 sm:p-10 lg:border-t-0 lg:border-l"
        >
          <div className="relative w-full">
            <div className="mask-radial-[60%_60%] mask-radial-from-55% mask-radial-at-center opacity-80">
              {map}
            </div>
            <span className="absolute top-[28.3%] left-[55.5%] -translate-x-1/2 -translate-y-1/2">
              <span
                data-loop
                className="absolute inset-0 animate-ping rounded-full bg-foreground/25 [animation-duration:2.4s]"
              />
              <span className="relative block size-3 rounded-full bg-foreground shadow-[0_2px_8px_rgb(0_0_0/0.3)] ring-[3px] ring-card" />
              <span className="absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-full bg-panel px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-foreground shadow-[0_4px_12px_-4px_rgb(0_0_0/0.25)] ring-1 ring-foreground/10">
                Budapest
              </span>
            </span>
          </div>
          <div className={cn(panel, "relative mx-auto w-full max-w-72 p-4")}>
            <p className="text-[13px] font-medium">Rent a server</p>
            <dl className="mt-3 space-y-2 font-mono text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">provider</dt>
                <dd className="text-foreground/85">local · Hungary</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">location</dt>
                <dd className="text-foreground/85">Budapest</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">server</dt>
                <dd className="text-foreground/85">dedicated</dd>
              </div>
            </dl>
            <p className="mt-4 flex items-center gap-2 rounded-lg bg-foreground/[0.04] px-2.5 py-1.5 font-mono text-xs ring-1 ring-foreground/10">
              <CheckIcon className="size-3 text-success" />
              <span className="text-foreground/85">your-team.redhorse.sh</span>
              <span className="ml-auto text-success">ready</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
