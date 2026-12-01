import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Geist_Pixel } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const pixel = Geist_Pixel({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
})

const description =
  "An orchestrator for AI coding agents: parallel agents in isolated sandboxes behind a deterministic security runtime, hosted or on a dedicated server you rent in a few clicks. Wrath runs security and UI/UX audits on top."

export const metadata: Metadata = {
  metadataBase: new URL("https://redhorse.sh"),
  title: "Redhorse — Secure orchestration for AI coding agents",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Redhorse",
    title: "Redhorse — Secure orchestration for AI coding agents",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Redhorse — Secure orchestration for AI coding agents",
    description,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#14120b" },
  ],
  colorScheme: "light dark",
}

// Runs in <head> before first paint: applies the saved theme, or the system one, so dark mode never
// flashes light. Keep in sync with components/theme.tsx.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light"}catch(e){}})()`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        sans.variable,
        mono.variable,
        pixel.variable
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
