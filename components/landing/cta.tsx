import { NotifyForm } from "./notify-form"

/** Closing headline in regular weight, centred, with the waitlist email field. The header and footer link here. */
export function CallToAction() {
  return (
    <section
      id="waitlist"
      aria-labelledby="cta-title"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl reveal text-center">
        <h2
          id="cta-title"
          className="font-display text-[2.5rem] leading-[1.1] font-normal tracking-[-0.03em] text-balance sm:text-5xl lg:text-[4.5rem]"
        >
          <span className="block">Your agents. Your rules.</span>
          <span className="block text-foreground/45">Your command.</span>
        </h2>
        <p className="mt-5 text-sm text-muted-foreground">
          The waitlist is open.
        </p>
        <NotifyForm className="mx-auto mt-8 max-w-md" />
      </div>
    </section>
  )
}
