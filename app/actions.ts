"use server"

import { ACCESS_INTENTS, TEAM_SIZES } from "@/components/landing/content"
import { pool } from "@/lib/db"

export type AccessState =
  | { status: "idle" }
  | {
      status: "error"
      message: string
      fields?: Partial<Record<Field, string>>
    }
  | { status: "success" }

type Field = "name" | "email" | "company" | "teamSize"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function requestAccess(
  _prev: AccessState,
  formData: FormData
): Promise<AccessState> {
  const get = (k: Field) => String(formData.get(k) ?? "").trim()
  const entry = {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    teamSize: get("teamSize"),
  }
  const rawIntent = String(formData.get("intent") ?? "")
  const intent = ACCESS_INTENTS.includes(
    rawIntent as (typeof ACCESS_INTENTS)[number]
  )
    ? rawIntent
    : "early-access"

  const fields: Partial<Record<Field, string>> = {}
  if (!entry.name) fields.name = "Tell us your name."
  if (!EMAIL.test(entry.email)) fields.email = "Enter a valid work email."
  if (!entry.company) fields.company = "Tell us where you work."
  if (!TEAM_SIZES.includes(entry.teamSize as (typeof TEAM_SIZES)[number]))
    fields.teamSize = "Pick a team size."
  if (Object.keys(fields).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fields,
    }
  }

  try {
    await pool.query(
      "insert into access_requests (name, email, company, team_size, intent) values ($1, $2, $3, $4, $5)",
      [
        entry.name,
        entry.email.toLowerCase(),
        entry.company,
        entry.teamSize,
        intent,
      ]
    )
  } catch (err) {
    console.error("[early-access] insert failed", err)
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again.",
    }
  }

  return { status: "success" }
}

export type NotifyState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" }

/** Hero waitlist field: email only. */
export async function notifyMe(
  _prev: NotifyState,
  formData: FormData
): Promise<NotifyState> {
  const email = String(formData.get("email") ?? "").trim()
  if (!EMAIL.test(email))
    return { status: "error", message: "Enter a valid email address." }

  try {
    // Signing up twice is fine: the address is stored once.
    await pool.query(
      "insert into launch_list (email) values ($1) on conflict (email) do nothing",
      [email.toLowerCase()]
    )
  } catch (err) {
    console.error("[launch-list] insert failed", err)
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again.",
    }
  }
  return { status: "success" }
}
