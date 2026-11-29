import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

/** One container for header, content and footer so every edge lines up. */
export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8"

// Surfaces as plain Tailwind classes so cn() can override shadcn's bg-card / ring defaults.
/** Plain white panel: wrath, header, dialog. */
export const glassClear =
  "bg-white shadow-[0_1px_2px_oklch(0_0_0/0.04),0_24px_48px_-32px_oklch(0_0_0/0.18)]"
/** Same panel with a slightly deeper shadow: redhorse highlights. */
export const glassWarm =
  "bg-white shadow-[0_1px_2px_oklch(0_0_0/0.05),0_30px_60px_-36px_oklch(0_0_0/0.25)]"

/** Hairline rim. Parent needs `relative` and a radius. */
export function Holo() {
  return <span aria-hidden="true" className="holo-rim" />
}

/** Small breathing diamond before a product name. */
export function Diamond({
  tone,
  delay = 0,
  className,
}: {
  tone: "redhorse" | "wrath"
  delay?: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      data-loop
      className={cn(
        "size-2 shrink-0 rotate-45 animate-[diamond-pulse_2.8s_ease-in-out_infinite] bg-(--diamond) shadow-[0_0_8px_var(--diamond)] will-change-[opacity,scale]",
        tone === "redhorse"
          ? "[--diamond:var(--brand)]"
          : "[--diamond:var(--foreground)]",
        className
      )}
      style={
        {
          "--glow": 0.72,
          opacity: 0.72,
          animationDelay: `${delay}s`,
        } as CSSProperties
      }
    />
  )
}

/** Lowercase monospace product name with its diamond. */
export function ProductName({
  name,
  className,
  delay,
}: {
  name: "redhorse" | "wrath"
  className?: string
  delay?: number
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-mono tracking-tight",
        className
      )}
    >
      {name === "wrath" && <Diamond tone={name} delay={delay} />}
      <span className={name === "redhorse" ? "font-pixel" : undefined}>
        {name}
      </span>
    </span>
  )
}
