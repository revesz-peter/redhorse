/** Oversized closing wordmark in the pixel face: static, faint, decorative. */
export function Footer() {
  return (
    <footer
      aria-hidden="true"
      className="overflow-hidden px-4 pt-6 pb-8 select-none"
    >
      <p
        className="text-center font-pixel leading-[0.9] whitespace-nowrap text-transparent"
        style={{
          fontSize: "19vw",
          backgroundImage:
            "linear-gradient(180deg, oklch(0.45 0.17 25 / 0.8), oklch(0.45 0.17 25 / 0.08))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        redhorse
      </p>
    </footer>
  )
}
