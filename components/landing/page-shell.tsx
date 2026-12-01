"use client"

import { useEffect, type ReactNode } from "react"
import { MotionConfig } from "motion/react"

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Client shell for the otherwise server-rendered page: applies the reduced-motion preference to every
 * motion component, and pauses looping CSS animations off-screen.
 */
export function PageShell({ children }: { children: ReactNode }) {
  // Looping CSS animations ([data-loop]) only run while on screen.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries)
        (e.target as HTMLElement).style.animationPlayState = e.isIntersecting
          ? "running"
          : "paused"
    })
    document.querySelectorAll("[data-loop]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease }}>
      {children}
    </MotionConfig>
  )
}
