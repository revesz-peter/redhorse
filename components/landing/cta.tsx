import { AccessButton } from "./access"

/** Dusk call-to-action-1 layout: one closing line and two actions. */
export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-4xl reveal text-center">
        <h2
          id="cta-title"
          className="font-display text-5xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance lg:text-6xl xl:text-7xl"
        >
          <span className="block">Your agents. Your rules.</span>
          <span className="block text-foreground/40">Your command.</span>
        </h2>
        <p className="mt-5 text-sm text-muted-foreground">
          The waitlist is open. We reply to every request within 24 hours.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <AccessButton size="lg">Join the waitlist</AccessButton>
          <AccessButton size="lg" variant="outline" intent="server">
            Reserve a server
          </AccessButton>
        </div>
      </div>
    </section>
  )
}
