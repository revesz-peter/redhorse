import { cn } from "@/lib/utils"
import { Diamond } from "./glass"

const tech = [
  "live targets",
  "defined checks",
  "repeatable runs",
  "security + UI/UX",
  "runs on Redhorse",
]

/** Wrath in the page's own card style: white panel, hairline ring, mono chips. */
export function WrathCard({ className }: { className?: string }) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl bg-white p-6 ring-1 ring-foreground/10 sm:p-8",
        className
      )}
    >
      <h3 className="flex items-center gap-2.5 text-lg font-medium">
        <Diamond tone="wrath" />
        Audits against live systems
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted-foreground">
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
