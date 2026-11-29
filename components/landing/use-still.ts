"use client"

import { useSyncExternalStore } from "react"
import { useReducedMotion } from "motion/react"

const subscribe = () => () => {}

/**
 * True when the visitor prefers reduced motion. Always false on the server and during hydration,
 * so the first client render matches the server HTML; it flips right after hydration.
 */
export function useStill() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  const reduce = useReducedMotion()
  return hydrated && !!reduce
}
