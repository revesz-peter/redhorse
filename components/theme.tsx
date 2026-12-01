"use client"

import { useSyncExternalStore } from "react"
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type Theme = "light" | "dark" | "system"

// The pre-paint script in app/layout.tsx reads the same key and applies the same rule.
const KEY = "theme"
const DARK = "(prefers-color-scheme: dark)"
const listeners = new Set<() => void>()

function read(): Theme {
  try {
    const t = localStorage.getItem(KEY)
    return t === "light" || t === "dark" ? t : "system"
  } catch {
    return "system"
  }
}

function apply(theme: Theme) {
  const dark =
    theme === "dark" || (theme === "system" && matchMedia(DARK).matches)
  const root = document.documentElement
  root.classList.toggle("dark", dark)
  root.style.colorScheme = dark ? "dark" : "light"
}

export function setTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, theme)
  } catch {}
  apply(theme)
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  // Follow the OS while the preference is "system".
  const mq = matchMedia(DARK)
  const onSystem = () => {
    if (read() === "system") apply("system")
    cb()
  }
  mq.addEventListener("change", onSystem)
  return () => {
    listeners.delete(cb)
    mq.removeEventListener("change", onSystem)
  }
}

/** The saved preference and the theme actually showing. Server render assumes light/system. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme)
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false
  )
  return { theme, dark }
}

/** Header icon button: flips between light and dark. */
export function ThemeToggle({ className }: { className?: string }) {
  const { dark } = useTheme()
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
        className
      )}
    >
      {dark ? (
        <SunIcon className="size-4" aria-hidden="true" />
      ) : (
        <MoonIcon className="size-4" aria-hidden="true" />
      )}
    </button>
  )
}

const options = [
  { value: "system", label: "System", icon: MonitorIcon },
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
] as const

/** Footer segmented control: system, light or dark. */
export function ThemeSwitch({ className }: { className?: string }) {
  const { theme } = useTheme()
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={cn(
        "inline-flex gap-0.5 rounded-full p-0.5 ring-1 ring-foreground/10",
        className
      )}
    >
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          aria-label={label}
          title={label}
          onClick={() => setTheme(value)}
          className={cn(
            "grid size-7 cursor-pointer place-items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
            theme === value
              ? "bg-foreground/10 text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Icon className="size-3.5" aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
