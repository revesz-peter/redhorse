"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import { MotionConfig } from "motion/react"

import { Button } from "@/components/ui/button"
import { AccessDialog } from "./access-dialog"
import type { AccessIntent } from "./content"

const ease = [0.22, 1, 0.36, 1] as const

const AccessContext = createContext<(intent?: AccessIntent) => void>(() => {})

/**
 * Client shell for the otherwise server-rendered page: owns the waitlist dialog, applies the
 * reduced-motion preference to every motion component, and pauses looping CSS animations off-screen.
 */
export function AccessProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [intent, setIntent] = useState<AccessIntent>("early-access")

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

  const openAccess = (next: AccessIntent = "early-access") => {
    setIntent(next)
    setOpen(true)
  }

  return (
    <AccessContext.Provider value={openAccess}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease }}>
        {children}
      </MotionConfig>
      <AccessDialog
        key={intent}
        open={open}
        onOpenChange={setOpen}
        intent={intent}
      />
    </AccessContext.Provider>
  )
}

export const useAccess = () => useContext(AccessContext)

/** A button that opens the waitlist dialog for the given intent. */
export function AccessButton({
  intent = "early-access",
  ...props
}: ComponentProps<typeof Button> & { intent?: AccessIntent }) {
  const openAccess = useAccess()
  return <Button {...props} onClick={() => openAccess(intent)} />
}
