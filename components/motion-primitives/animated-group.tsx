"use client"

// From Tailark (motion-primitives/animated-group). Changes: only opacity/transform
// presets, and the motion components are created once at module level so a parent
// re-render never remounts the children (the original calls m.create in render).
import { LazyMotion, domAnimation, m, type Variants } from "motion/react"
import * as React from "react"

type PresetType = "fade" | "slide"

const ease = [0.22, 1, 0.36, 1] as const

const presets: Record<PresetType, Variants> = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slide: {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  },
}

export function AnimatedGroup({
  children,
  className,
  itemClassName,
  preset = "slide",
  delay = 0,
  stagger = 0.06,
}: {
  children: React.ReactNode
  className?: string
  itemClassName?: string
  preset?: PresetType
  delay?: number
  stagger?: number
}) {
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial="hidden"
        animate="visible"
        variants={container}
        className={className}
      >
        {React.Children.map(children, (child) =>
          child == null ? null : (
            <m.div variants={presets[preset]} className={itemClassName}>
              {child}
            </m.div>
          )
        )}
      </m.div>
    </LazyMotion>
  )
}
