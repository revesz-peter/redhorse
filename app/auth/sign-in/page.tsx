"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { LoaderCircleIcon } from "lucide-react"

import { glassClear, Holo } from "@/components/landing/glass"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth/client"
import { cn } from "@/lib/utils"

export default function SignInPage() {
  const router = useRouter()
  const [mode, setMode] = useState<"in" | "up">("in")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get("email") ?? "").trim()
    const password = String(form.get("password") ?? "")
    const name = String(form.get("name") ?? "").trim()

    setPending(true)
    setError(null)
    try {
      const { error } =
        mode === "in"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({
              email,
              password,
              name: name || email,
            })
      if (error) {
        setError(
          error.message ?? "That didn't work. Check your details and try again."
        )
        return
      }
      router.push("/admin")
      router.refresh()
    } catch {
      setError("Couldn't reach the auth service. Try again in a moment.")
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="relative isolate grid min-h-svh place-items-center px-4">
      <div
        className={cn("relative w-full max-w-sm rounded-2xl p-7", glassClear)}
      >
        <Holo />
        <div className="relative">
          <p className="font-mono text-[15px] tracking-tight">redhorse</p>
          <h1 className="mt-4 font-display text-4xl leading-none font-semibold tracking-[-0.035em]">
            {mode === "in" ? "Sign in" : "Create an account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Team access to waitlist requests.
          </p>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
            {mode === "up" && (
              <div className="grid gap-1.5">
                <Label htmlFor="name" className="text-xs text-foreground/85">
                  Name
                </Label>
                <Input id="name" name="name" autoComplete="name" />
              </div>
            )}
            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-xs text-foreground/85">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="password" className="text-xs text-foreground/85">
                Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete={
                  mode === "in" ? "current-password" : "new-password"
                }
                minLength={8}
                required
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" disabled={pending}>
              {pending && <LoaderCircleIcon className="animate-spin" />}
              {mode === "in" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <button
            type="button"
            onClick={() => {
              setMode(mode === "in" ? "up" : "in")
              setError(null)
            }}
            className="mt-4 rounded-sm text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            {mode === "in"
              ? "No account yet? Create one"
              : "Have an account? Sign in"}
          </button>
        </div>
      </div>
    </main>
  )
}
