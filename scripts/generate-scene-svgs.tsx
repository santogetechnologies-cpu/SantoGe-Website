/**
 * Renders the animated React scenes in components/scenes.tsx to standalone,
 * self-animating SVG files (embedded CSS keyframes + palette variables), so
 * the illustrations served via <img src="/images/*.svg"> are animated too.
 *
 * Usage:  npx tsx scripts/generate-scene-svgs.tsx [outDir]
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { join } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { createElement } from "react"
import { SCENES } from "../components/scenes"
import { PALETTES, paletteVars, type SceneKind } from "../lib/page-theme"

const root = join(__dirname, "..")
const outDir = process.argv[2] || join(root, "public", "images")
mkdirSync(outDir, { recursive: true })

const css = readFileSync(join(root, "app", "scenes.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .trim()

const pal = (name: string) => PALETTES.find((p) => p.name === name) || PALETTES[0]

/** file name → [scene, palette, symbol/tag] */
const FILES: Record<string, [SceneKind, string, string?]> = {
  "blog-ai-automation": ["ai", "aurora"],
  "blog-business-analytics": ["analytics", "ocean"],
  "blog-data-analysis": ["analytics", "lagoon"],
  "blog-data-analytics-team": ["team", "cobalt"],
  "blog-ml-analytics": ["ai", "nebula"],
  "blog-software-collaboration": ["team", "indigo"],
  "blog-software-development": ["code", "orchid"],
  "blog-transformation": ["migration", "sunset"],
  "case-analytics": ["analytics", "jade"],
  "case-automation": ["cloud", "aurora", "AUTOMATE"],
  "case-ecommerce": ["commerce", "coral"],
  "case-marketing": ["cost", "saffron", "$"],
  "case-software": ["code", "ocean"],
  "case-web-systems": ["cloud", "cobalt", "WEB SYSTEMS"],
  "industry-automotive": ["cloud", "nebula", "AUTO IOT"],
  "industry-education": ["team", "saffron"],
  "industry-finance": ["cost", "jade", "$"],
  "industry-healthcare": ["compliance", "lagoon"],
  "industry-manufacturing": ["analytics", "ember"],
  "industry-real-estate": ["city", "indigo", "PROPERTY"],
  "industry-retail": ["commerce", "orchid", "$"],
  "industry-travel": ["city", "ocean", "TRAVEL"],
}

const preview = process.argv.includes("--preview")
const entries: Array<[string, SceneKind, string, string?]> = preview
  ? (Object.keys(SCENES) as SceneKind[]).map((k, i) => [`preview-${k}`, k, PALETTES[i % PALETTES.length].name, undefined])
  : Object.entries(FILES).map(([f, [k, p, s]]) => [f, k, p, s])

for (const [file, kind, paletteName, extra] of entries) {
  const vars = Object.entries(paletteVars(pal(paletteName)))
    .map(([k, v]) => `${k}:${v}`)
    .join(";")
  let markup = renderToStaticMarkup(
    createElement(SCENES[kind], { uid: file.replace(/[^a-z0-9]/gi, ""), ...(extra && extra.length <= 2 ? { symbol: extra } : {}), ...(extra && extra.length > 2 ? { tag: extra } : {}) }),
  )
  markup = markup.replace(
    /^<svg([^>]*)>/,
    (_m, attrs: string) =>
      `<svg${attrs.replace(/\sstyle="[^"]*"/, "")} style="${vars}"><style>${css} .sc{background:transparent}</style>`,
  )
  writeFileSync(join(outDir, `${file}.svg`), markup)
  console.log("wrote", file, kind, paletteName, `${(markup.length / 1024).toFixed(1)}kB`)
}
