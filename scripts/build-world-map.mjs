// Generates public/world-map.svg once (Dusk's dotted map as a static asset: zero DOM nodes, cached).
// Usage: node scripts/build-world-map.mjs
import { writeFileSync } from "node:fs"
import DottedMap from "dotted-map"

const map = new DottedMap({ height: 55, grid: "diagonal" })
const svg = map.getSVG({ radius: 0.34, color: "#1f1f1f", shape: "circle", backgroundColor: "transparent" })
writeFileSync(new URL("../public/world-map.svg", import.meta.url), svg)
console.log(`wrote public/world-map.svg (${(svg.length / 1024).toFixed(0)} KB)`)
