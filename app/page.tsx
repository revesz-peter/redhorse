import type { ReactNode } from "react"

import { AccessProvider } from "@/components/landing/access"
import { Marquee } from "@/components/landing/bits"
import { CallToAction } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { container } from "@/components/landing/glass"
import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Runtime } from "@/components/landing/runtime"
import { Servers } from "@/components/landing/servers"
import { Team } from "@/components/landing/team"
import { Workflow } from "@/components/landing/workflow"
import { WorldMap } from "@/components/landing/world-map"
import { Wrath } from "@/components/landing/wrath"

const integrations = [
  "GitHub",
  "Slack",
  "Linear",
  "Sentry",
  "MCP servers",
  "Skills",
  "CLI",
  "Web",
  "Desktop",
  "iOS",
]

/** Full-width hairline above each section, content in the shared container. */
function Band({ children }: { children: ReactNode }) {
  return (
    <div className="border-t border-foreground/10">
      <div className={container}>{children}</div>
    </div>
  )
}

// Server-rendered page. Only the header, hero, workflow, team and the waitlist dialog
// hydrate on the client.
export default function Page() {
  return (
    <AccessProvider>
      <div className="relative isolate flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-background px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:ring-2 focus:ring-ring"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
          <Hero />
          <div className="border-y border-foreground/10 py-5">
            <Marquee label="Works with" items={integrations} />
          </div>
          <div className={container}>
            <Workflow />
          </div>
          <Band>
            <Team />
          </Band>
          <Band>
            <Runtime />
          </Band>
          <Band>
            <Wrath />
          </Band>
          <Band>
            <Servers map={<WorldMap />} />
          </Band>
          <Band>
            <CallToAction />
          </Band>
        </main>
        <div className="border-t border-foreground/10">
          <Footer />
        </div>
      </div>
    </AccessProvider>
  )
}
