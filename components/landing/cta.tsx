import { AccessButton } from "./access"

/** Closing headline in regular weight, centred, with two actions. */
export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl reveal text-center">
        <h2
          id="cta-title"
          className="font-display text-[2.5rem] leading-[1.1] font-normal tracking-[-0.03em] text-balance sm:text-5xl lg:text-[4.5rem]"
        >
          <span className="block">Your agents. Your rules.</span>
          <span className="block text-foreground/45">Your command.</span>
        </h2>
        <p className="mt-5 text-sm text-muted-foreground">
          The waitlist is open. We reply to every request within 24 hours.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <AccessButton size="lg">Join the waitlist</AccessButton>
          <AccessButton size="lg" variant="secondary" intent="server">
            Reserve a server
          </AccessButton>
        </div>
      </div>
    </section>
  )
}
