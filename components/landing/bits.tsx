import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

// Product screens are monochrome. Green marks success, red marks denied or failing.
const tone = {
  cmd: "text-foreground",
  dim: "text-muted-foreground",
  key: "text-brand",
  ok: "text-success",
  bad: "text-red",
  warn: "text-foreground/85",
}

/** Inline coloured span for code. */
export function T({
  t,
  children,
}: {
  t: keyof typeof tone
  children: ReactNode
}) {
  return <span className={tone[t]}>{children}</span>
}

/**
 * Example code / terminal block, labelled "example": nothing here is real output.
 * Keyboard-scrollable on desktop; wraps on phones so nothing is cut off.
 */
export function Code({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <figure
      className={cn("min-w-0 overflow-hidden rounded-lg glass-well", className)}
    >
      <figcaption className="flex items-center justify-between gap-4 border-b border-foreground/6 px-3 py-1.5 font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase">
        <span className="truncate">{label}</span>
        <span className="shrink-0 opacity-80">example</span>
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={`${label}, example output`}
        className="scroll-quiet overflow-x-auto px-3 py-2.5 font-mono text-[12px] leading-[1.7] text-foreground/90 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none max-sm:break-words max-sm:whitespace-pre-wrap"
      >
        <code>{children}</code>
      </pre>
    </figure>
  )
}

export function Chips({
  items,
  className,
}: {
  items: string[]
  className?: string
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md bg-background/40 px-2 py-0.5 font-mono text-xs text-foreground/80 ring-1 ring-foreground/8"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Small mono section label. */
export function Kicker({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "reveal font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase",
        className
      )}
    >
      {children}
    </p>
  )
}

/** Two-tone heading: a black lead line, then a muted second line. */
export function TwoTone({
  id,
  lead,
  rest,
  className,
}: {
  id?: string
  lead: ReactNode
  rest: ReactNode
  className?: string
}) {
  return (
    <h2
      id={id}
      className={cn(
        "max-w-4xl reveal font-display text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground/40 sm:text-[2.75rem] lg:text-5xl",
        className
      )}
    >
      <span className="text-foreground">{lead}</span>{" "}
      <br className="max-sm:hidden" />
      {/* Balanced on its own from sm up, so the muted line never ends on a lone word */}
      <span className="sm:inline-block sm:text-balance">{rest}</span>
    </h2>
  )
}

/** One auto-scrolling row. Duplicated for a seamless loop; still under reduced motion. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {items.map((item) => (
        <li
          key={item}
          className="font-mono text-sm whitespace-nowrap text-foreground/60"
        >
          {item}
        </li>
      ))}
    </ul>
  )
  return (
    <div
      aria-label={label}
      role="region"
      className="overflow-hidden mask-x-from-85% mask-x-to-100%"
    >
      <div
        data-loop
        className="flex w-max animate-[marquee_28s_linear_infinite] motion-reduce:animate-none"
      >
        {row()}
        {row(true)}
      </div>
    </div>
  )
}
