"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { XIcon } from "lucide-react"

import { ThemeToggle } from "@/components/theme"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { container } from "./glass"

// One uniform list, in page order. The wordmark scrolls back to the top.

/** Waitlist buttons: back to the top, with the cursor in the hero email field. */
function toSignup(e: React.MouseEvent) {
  e.preventDefault()
  window.scrollTo({ top: 0 })
  history.replaceState(null, "", "/")
  document.getElementById("hero-email")?.focus({ preventScroll: true })
}
const menu = [
  { href: "#runtime", label: "Runtime" },
  { href: "#wrath", label: "Wrath" },
  { href: "#servers", label: "Deployment" },
]

/**
 * Flat sticky bar in the page colour: wordmark left, links centred, theme toggle and the waitlist
 * pill right. A hairline appears once the page scrolls under it. Full-screen menu on small screens.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock page scroll while the mobile menu is open; Escape closes it.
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

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background transition-colors duration-200",
        scrolled || open ? "border-foreground/10" : "border-transparent"
      )}
    >
      <nav
        aria-label="Main"
        data-state={open ? "active" : undefined}
        className={cn(
          container,
          "relative flex h-14 items-center justify-between"
        )}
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

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 text-sm lg:flex">
          {menu.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link
            href="/"
            onClick={toSignup}
            className={buttonVariants({
              size: "sm",
              className: "ml-1 max-sm:hidden",
            })}
          >
            Join the waitlist
          </Link>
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
        </div>
      </nav>

      {/* Mobile menu: fills the screen below the bar on a solid background */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-background px-5 pt-6 pb-8 lg:hidden"
        >
          {/* Solid background at once; only the contents fade in */}
          <div className="animate-in duration-200 fade-in-0">
            <ul>
              {menu.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-4xl font-normal tracking-[-0.03em] text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/"
              onClick={(e) => {
                setOpen(false)
                toSignup(e)
              }}
              className={buttonVariants({
                size: "lg",
                className: "mt-8 w-full",
              })}
            >
              Join the waitlist
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
