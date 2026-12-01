"use server"

import { pool } from "@/lib/db"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type NotifyState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" }

/** Waitlist signup (hero and closing section): email only. */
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
