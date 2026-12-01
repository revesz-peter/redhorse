import { cn } from "@/lib/utils"
import { Diamond, tile } from "./glass"

const tech = [
  "live targets",
  "defined checks",
  "repeatable runs",
  "security + UI/UX",
  "runs on Redhorse",
]

/** Wrath in the page's own card style: flat tile, two-tone text, mono chips. */
export function WrathCard({ className }: { className?: string }) {
  return (
    <article className={cn(tile, "flex flex-col p-5 sm:p-7", className)}>
      <h3 className="flex items-center gap-2.5 text-[1.0625rem] leading-snug tracking-[-0.005em] sm:text-lg">
        <Diamond tone="wrath" />
        Audits against live systems
      </h3>
      <p className="mt-1 text-[1.0625rem] leading-snug tracking-[-0.005em] text-pretty text-muted-foreground sm:text-lg">
        Cybersecurity and UI/UX checks, a defined set that runs the same way
        every time, as agents in isolated sandboxes on Redhorse, so
        vulnerabilities and usability issues surface before users find them, and
        regressions show up the moment they appear.
      </p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {tech.map((item) => (
          <li
            key={item}
            className="rounded-md bg-foreground/5 px-2 py-1 font-mono text-xs text-foreground/80 ring-1 ring-foreground/8"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}
