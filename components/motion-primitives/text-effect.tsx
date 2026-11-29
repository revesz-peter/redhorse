"use client"

// From Tailark (motion-primitives/text-effect), trimmed to the opacity + transform
// presets so nothing but transform and opacity is ever animated.
import {
  LazyMotion,
  domAnimation,
  m,
  type Transition,
  type Variants,
} from "motion/react"
import * as React from "react"

type PresetType = "fade" | "slide"
type PerType = "word" | "char"

export type TextEffectProps = {
  children: string
  per?: PerType
  as?: "p" | "span" | "h1" | "h2" | "h3" | "div"
  className?: string
  preset?: PresetType
  delay?: number
  speedReveal?: number
  speedSegment?: number
  segmentTransition?: Transition
  /** Render a screen-reader copy of the text (default). Turn off when the parent provides one. */
  srText?: boolean
}

const stagger: Record<PerType, number> = { char: 0.03, word: 0.05 }

const presets: Record<PresetType, Variants> = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slide: { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } },
}

export function TextEffect({
  children,
  per = "word",
  as = "p",
  className,
  preset = "slide",
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  segmentTransition,
  srText = true,
}: TextEffectProps) {
  const MotionTag = m[as]
  const segments = per === "char" ? children.split("") : children.split(/(\s+)/)

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger[per] / speedReveal,
        delayChildren: delay,
      },
    },
  }
  const item: Variants = {
    ...presets[preset],
    visible: {
      ...(presets[preset].visible as object),
      transition: { duration: 0.3 / speedSegment, ...segmentTransition },
    },
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionTag
        initial="hidden"
        animate="visible"
        variants={container}
        className={className}
      >
        {srText && <span className="sr-only">{children}</span>}
        {segments.map((segment, i) =>
          // Plain spaces keep normal line breaking between the animated words.
          /^\s+$/.test(segment) ? (
            <span key={i} aria-hidden="true">
              {" "}
            </span>
          ) : (
            <m.span
              key={`${i}-${segment}`}
              aria-hidden="true"
              variants={item}
              className="inline-block whitespace-pre"
            >
              {segment}
            </m.span>
          )
        )}
      </MotionTag>
    </LazyMotion>
  )
}
