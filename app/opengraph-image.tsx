import { ImageResponse } from "next/og"

// Social preview card, generated at build time in the brand's colours.
export const alt = "Redhorse — Secure orchestration for AI coding agents"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        color: "#141414",
        background: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          fontFamily: "monospace",
          color: "#9f1d20",
        }}
      >
        redhorse
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          lineHeight: 1,
          fontWeight: 600,
          letterSpacing: "-0.04em",
        }}
      >
        <span>Fleets of coding agents.</span>
        <span style={{ color: "#9a9a9a" }}>Fast, secure,</span>
        <span style={{ color: "#9a9a9a" }}>better to work with.</span>
      </div>
      <div style={{ fontSize: 28, color: "#6b6b6b" }}>
        Isolated sandboxes · deterministic security runtime · Wrath audits
      </div>
    </div>,
    size
  )
}
