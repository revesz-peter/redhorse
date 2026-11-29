"use client"

import { useActionState } from "react"
import { CheckIcon, LoaderCircleIcon } from "lucide-react"

import { requestAccess, type AccessState } from "@/app/actions"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TEAM_SIZES, type AccessIntent } from "./content"
import { glassClear, Holo, ProductName } from "./glass"

const initial: AccessState = { status: "idle" }

export function AccessDialog({
  open,
  onOpenChange,
  intent,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  intent: AccessIntent
}) {
  const server = intent === "server"
  const [state, action, pending] = useActionState(requestAccess, initial)
  const err = state.status === "error" ? (state.fields ?? {}) : {}

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`${glassClear} gap-5 bg-popover p-6 ring-0 sm:max-w-md`}
      >
        <Holo />
        {state.status === "success" ? (
          <div
            className="relative flex flex-col items-start gap-3 py-2"
            role="status"
          >
            <span className="grid size-9 place-items-center rounded-full bg-success/15 text-success">
              <CheckIcon className="size-4" />
            </span>
            <DialogTitle className="text-lg">
              You&apos;re on the list.
            </DialogTitle>
            <DialogDescription>
              Thanks. We reply to every request within 24 hours.
            </DialogDescription>
          </div>
        ) : (
          <>
            <DialogHeader className="relative">
              <ProductName
                name="redhorse"
                className="text-xs text-muted-foreground"
              />
              <DialogTitle className="text-lg">
                {server ? "Reserve a dedicated server" : "Join the waitlist"}
              </DialogTitle>
              <DialogDescription>
                {server
                  ? "Tell us about your team and we'll set up a dedicated Redhorse server for you. We reply within 24 hours."
                  : "Redhorse and Wrath open to teams from the waitlist. Tell us about your team. We reply within 24 hours."}
              </DialogDescription>
            </DialogHeader>

            <form action={action} className="relative grid gap-4" noValidate>
              <input type="hidden" name="intent" value={intent} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Name" error={err.name}>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    aria-invalid={!!err.name || undefined}
                    aria-describedby={err.name ? "name-error" : undefined}
                  />
                </Field>
                <Field id="company" label="Company" error={err.company}>
                  <Input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    required
                    aria-invalid={!!err.company || undefined}
                    aria-describedby={err.company ? "company-error" : undefined}
                  />
                </Field>
              </div>
              <Field id="email" label="Work email" error={err.email}>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={!!err.email || undefined}
                  aria-describedby={err.email ? "email-error" : undefined}
                />
              </Field>
              <Field id="teamSize" label="Team size" error={err.teamSize}>
                <Select name="teamSize" required>
                  <SelectTrigger
                    id="teamSize"
                    className="w-full"
                    aria-invalid={!!err.teamSize || undefined}
                    aria-describedby={
                      err.teamSize ? "teamSize-error" : undefined
                    }
                  >
                    <SelectValue placeholder="Engineers on your team" />
                  </SelectTrigger>
                  <SelectContent>
                    {TEAM_SIZES.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              {state.status === "error" && (
                <p role="alert" className="text-xs text-destructive">
                  {state.message}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={pending}
                className="mt-1 h-10"
              >
                {pending && <LoaderCircleIcon className="animate-spin" />}
                {pending
                  ? "Sending…"
                  : server
                    ? "Reserve a server"
                    : "Join the waitlist"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                No spam, no newsletter. A person replies within 24 hours.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-xs text-foreground/85">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
