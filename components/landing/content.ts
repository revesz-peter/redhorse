export const TEAM_SIZES = [
  "1–10",
  "11–50",
  "51–200",
  "201–1,000",
  "1,000+",
] as const

/** What the early-access form is for: general access, or a dedicated server. */
export type AccessIntent = "early-access" | "server"
export const ACCESS_INTENTS = ["early-access", "server"] as const
