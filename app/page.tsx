import { AccessProvider } from "@/components/landing/access"
import { TileGrid } from "@/components/landing/bits"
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
          {/* Sections are separated by whitespace, not rules */}
          <div className={container}>
            <section aria-labelledby="works-with" className="pb-10 md:pb-14">
              <h2
                id="works-with"
                className="mb-5 text-center text-sm text-muted-foreground"
              >
                Works with the tools your team already uses
              </h2>
              <TileGrid label="Integrations" items={integrations} />
            </section>
            <Workflow />
            <Team />
            <Runtime />
            <Wrath />
            <Servers map={<WorldMap />} />
            <CallToAction />
          </div>
        </main>
        <Footer />
      </div>
    </AccessProvider>
  )
}
