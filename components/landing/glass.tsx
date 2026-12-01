import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

/** One container for header, content and footer so every edge lines up. */
export const container = "mx-auto w-full max-w-[1300px] px-5 md:px-8"

// Surfaces as plain Tailwind classes so cn() can override shadcn's bg-card / ring defaults.
/** Flat tile one step off the page, tiny radius, faint hairline: section cards. */
export const tile = "rounded-[4px] bg-card ring-1 ring-foreground/[0.05]"
/** A product window: lighter panel, 10px radius, hairline and a soft drop. */
export const panel =
  "rounded-[10px] bg-panel ring-1 ring-foreground/10 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-26px_rgb(0_0_0/0.3)]"
/** Painted field that product windows float on. */
export const field = "wallpaper rounded-[4px] p-3 sm:p-6 lg:p-10"
/** Floating panel: header menu, dialog, sign-in. */
export const glassClear =
  "bg-panel shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-32px_rgb(0_0_0/0.25)]"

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
