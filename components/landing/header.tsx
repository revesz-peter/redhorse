"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAccess } from "./access"

// One uniform list, in page order. The wordmark scrolls back to the top.
const menu = [
  { href: "#runtime", label: "Runtime" },
  { href: "#wrath", label: "Wrath" },
  { href: "#servers", label: "Deployment" },
]

/**
 * Dusk hero-9 header, adapted: a clean full-width bar at the top that gathers into a centred pill on scroll
 * (a layout/FLIP animation, so only transform and opacity animate), plus Dusk's full-screen mobile menu.
 */
export function Header() {
  const openAccess = useAccess()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock page scroll while the mobile menu is open (Dusk behaviour); Escape closes it.
  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.documentElement.classList.remove("overflow-hidden")
    }
  }, [open])

  const pill = scrolled && !open

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4">
      <motion.nav
        layout
        aria-label="Main"
        data-state={open ? "active" : undefined}
        style={{ borderRadius: pill ? 999 : 0 }}
        className={cn(
          "relative z-10 mx-auto flex items-center justify-between",
          pill
            ? "mt-4 h-12 max-w-3xl pr-1.5 pl-5"
            : "mt-0 h-18 max-w-7xl px-1 sm:px-4"
        )}
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ opacity: pill ? 1 : 0 }}
          className="absolute inset-0 rounded-[inherit] bg-white/95 shadow-[0_12px_30px_-16px_oklch(0_0_0/0.25)] ring-1 ring-foreground/10"
        />

        <motion.div
          layout="position"
          className="relative flex items-center gap-10"
        >
          <Link
            href="/"
            onClick={(e) => {
              // Already on the page: scroll to the top and drop any #section from the URL.
              e.preventDefault()
              setOpen(false)
              window.scrollTo({ top: 0 })
              history.replaceState(null, "", "/")
            }}
            className="rounded-md py-1.5 font-pixel text-[21px] leading-none tracking-normal text-red focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            redhorse
          </Link>
          <ul className="hidden items-center gap-2 text-sm lg:flex">
            {menu.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block rounded-full px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          layout="position"
          className="relative flex items-center gap-2"
        >
          <Button
            size="sm"
            onClick={() => openAccess()}
            className="max-sm:hidden"
          >
            Join the waitlist
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative grid size-9 place-items-center rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none lg:hidden"
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex w-4.5 flex-col gap-[6px] duration-200",
                open && "scale-0 rotate-180 opacity-0"
              )}
            >
              <span className="h-0.5 w-full rounded-full bg-foreground" />
              <span className="h-0.5 w-full rounded-full bg-foreground" />
            </span>
            <XIcon
              aria-hidden="true"
              className={cn(
                "absolute size-5 duration-200",
                open
                  ? "scale-100 rotate-0 opacity-100"
                  : "scale-0 -rotate-180 opacity-0"
              )}
            />
          </button>
        </motion.div>
      </motion.nav>

      {/* Mobile menu: full screen from the very top, so the nav row (z-10 above it) sits on a solid
          background instead of the page showing through */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 overflow-y-auto bg-background px-5 pt-22 pb-8 lg:hidden"
        >
          {/* Solid background at once; only the contents fade in */}
          <div className="animate-in duration-200 fade-in-0">
            <ul>
              {menu.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-4xl font-semibold tracking-[-0.035em] text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              size="lg"
              className="mt-8 w-full"
              onClick={() => {
                setOpen(false)
                openAccess()
              }}
            >
              Join the waitlist
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
