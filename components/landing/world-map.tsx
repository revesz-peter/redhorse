/**
 * Dusk features-7 dotted world map, pre-rendered to /world-map.svg (scripts/build-world-map.mjs). Decorative.
 * The SVG is used as a mask over the ink colour, so the dots follow the theme instead of staying near-black.
 */
export function WorldMap() {
  return (
    <div
      aria-hidden="true"
      className="aspect-[109/55] w-full bg-foreground/75"
      style={{
        maskImage: "url(/world-map.svg)",
        WebkitMaskImage: "url(/world-map.svg)",
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  )
}
