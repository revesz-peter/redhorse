"use client"

import { useActionState, useId } from "react"
import { ArrowRightIcon, CheckIcon, LoaderCircleIcon } from "lucide-react"

import { notifyMe, type NotifyState } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { glassClear, Holo } from "./glass"

const initial: NotifyState = { status: "idle" }

/** One-field waitlist signup. */
export function NotifyForm({
  className,
  inputId: fixedId,
}: {
  className?: string
  /** Stable id for the email input, so other parts of the page can focus it. */
  inputId?: string
}) {
  const [state, action, pending] = useActionState(notifyMe, initial)
  // The form appears twice on the page (hero and closing section), so ids are per instance.
  const id = useId()
  const inputId = fixedId ?? `${id}-email`
  const errorId = `${id}-error`

  if (state.status === "success") {
    return (
      <p
        role="status"
        className={cn(
          "relative flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm",
          glassClear,
          className
        )}
      >
        <Holo />
        <CheckIcon
          className="relative size-4 text-success"
          aria-hidden="true"
        />
        <span className="relative">You&apos;re on the waitlist.</span>
      </p>
    )
  }

  return (
    <form action={action} noValidate className={cn("w-full", className)}>
      <div
        className={cn(
          "relative flex h-12 items-center gap-1.5 rounded-full p-1.5 pl-5 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ring/60",
          glassClear
        )}
      >
        <Holo />
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <Input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={state.status === "error" ? errorId : undefined}
          className="relative h-full flex-1 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
        <Button
          type="submit"
          disabled={pending}
          className="relative h-full px-4"
        >
          {pending ? <LoaderCircleIcon className="animate-spin" /> : null}
          Join the waitlist
          {!pending && <ArrowRightIcon data-icon="inline-end" />}
        </Button>
      </div>
      {state.status === "error" && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-left text-xs text-destructive"
        >
          {state.message}
        </p>
      )}
    </form>
  )
}
