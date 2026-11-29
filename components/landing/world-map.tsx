/* eslint-disable @next/next/no-img-element -- decorative static SVG; next/image adds nothing here */

/** Dusk features-7 dotted world map, pre-rendered to /world-map.svg (scripts/build-world-map.mjs). Decorative. */
export function WorldMap() {
  return (
    <img
      src="/world-map.svg"
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className="w-full"
    />
  )
}
