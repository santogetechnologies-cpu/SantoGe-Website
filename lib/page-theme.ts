import type { CSSProperties } from "react"

/**
 * Deterministic per-page visual identity.
 *
 * Every URL hashes to a palette, a hero layout, a background pattern and an
 * illustration, so 1,200+ programmatic pages each get a distinct (but stable,
 * SSR-safe) look while sharing one design system.
 */

export interface Palette {
  name: string
  /** primary accent */
  a: string
  /** secondary accent */
  b: string
  /** tertiary highlight */
  c: string
  /** text-safe darker accent (WCAG-friendly on white) */
  ink: string
  /** deep tone for dark bands */
  deep: string
  /** very light tint for soft surfaces */
  soft: string
}

export const PALETTES: Palette[] = [
  { name: "ember", a: "#E5322D", b: "#FF8A3D", c: "#FFC145", ink: "#C0221D", deep: "#250A0A", soft: "#FFF3EE" },
  { name: "indigo", a: "#4F46E5", b: "#8B5CF6", c: "#22D3EE", ink: "#4338CA", deep: "#13113A", soft: "#F1F0FF" },
  { name: "lagoon", a: "#0E9F9A", b: "#22C55E", c: "#38BDF8", ink: "#0F766E", deep: "#05282A", soft: "#EAFBF7" },
  { name: "saffron", a: "#EA8A0C", b: "#F43F5E", c: "#FACC15", ink: "#B45309", deep: "#2A1604", soft: "#FFF7E9" },
  { name: "orchid", a: "#C026D3", b: "#6366F1", c: "#F472B6", ink: "#A21CAF", deep: "#260933", soft: "#FCF0FE" },
  { name: "ocean", a: "#2563EB", b: "#06B6D4", c: "#34D399", ink: "#1D4ED8", deep: "#0A1A3F", soft: "#EEF4FF" },
  { name: "jade", a: "#059669", b: "#84CC16", c: "#0EA5E9", ink: "#047857", deep: "#052419", soft: "#ECFBF3" },
  { name: "sunset", a: "#F43F5E", b: "#F97316", c: "#A855F7", ink: "#E11D48", deep: "#2C0A18", soft: "#FFF0F3" },
  { name: "cobalt", a: "#3B4FE0", b: "#EC4899", c: "#F59E0B", ink: "#3341C4", deep: "#10143D", soft: "#F0F2FF" },
  { name: "aurora", a: "#7C3AED", b: "#06B6D4", c: "#10B981", ink: "#6D28D9", deep: "#170B36", soft: "#F4EFFF" },
  { name: "coral", a: "#FF5A5F", b: "#FFB400", c: "#00A699", ink: "#DC2F35", deep: "#2B0F10", soft: "#FFF2F2" },
  { name: "nebula", a: "#0891B2", b: "#A855F7", c: "#F472B6", ink: "#0E7490", deep: "#071E2A", soft: "#ECF9FC" },
]

export type SceneKind =
  | "migration"
  | "cost"
  | "compliance"
  | "city"
  | "ai"
  | "commerce"
  | "code"
  | "cloud"
  | "team"
  | "analytics"

export interface PageTheme {
  seed: string
  index: number
  palette: Palette
  /** 0 = deep immersive, 1 = light aurora mesh, 2 = tinted split */
  heroVariant: 0 | 1 | 2
  /** background pattern 0 grid · 1 dots · 2 rings · 3 diagonal */
  pattern: 0 | 1 | 2 | 3
  /** rotation of gradient mesh in degrees */
  angle: number
}

/** FNV-1a 32-bit hash: tiny, fast, stable across server and client. */
export function hashString(input: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

export function themeFor(seed: string): PageTheme {
  const clean = (seed || "/").replace(/\/+$/, "") || "/"
  const h = hashString(clean)
  const index = h % PALETTES.length
  return {
    seed: clean,
    index,
    palette: PALETTES[index],
    heroVariant: ((h >>> 5) % 3) as 0 | 1 | 2,
    pattern: ((h >>> 9) % 4) as 0 | 1 | 2 | 3,
    angle: (h >>> 13) % 360,
  }
}

function hexToRgb(hex: string): string {
  const n = parseInt(hex.replace("#", ""), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

/** CSS custom properties consumed by studio.css + scenes.css */
export function paletteVars(p: Palette): Record<string, string> {
  return {
    "--accent": p.a,
    "--accent-2": p.b,
    "--accent-3": p.c,
    "--accent-ink": p.ink,
    "--deep": p.deep,
    "--soft": p.soft,
    "--accent-rgb": hexToRgb(p.a),
    "--accent-2-rgb": hexToRgb(p.b),
    "--accent-3-rgb": hexToRgb(p.c),
    "--accent-glow": `rgb(${hexToRgb(p.a)} / 0.32)`,
  }
}

export function themeStyle(theme: PageTheme): CSSProperties {
  return { ...paletteVars(theme.palette), "--mesh-angle": `${theme.angle}deg` } as CSSProperties
}

const SCENE_RULES: Array<[RegExp, SceneKind]> = [
  [/migrat|legacy|rescue|modern|php|angular|jquery|monolith|upgrade|replatform|rewrite/, "migration"],
  [/hipaa|gdpr|soc-?2|pci|finra|fca|apra|pipeda|iso|complian|secur|audit|privacy|gov|regulat|cps234|nhs|dpdp/, "compliance"],
  [/\bai\b|-ai-|^ai-|-ai$|rag|llm|mcp|agent|gpt|machine|ml-|chatbot|vision|nlp|genai|copilot|predict/, "ai"],
  [/ecommerce|e-commerce|shopify|magento|woo|store|retail|marketplace|checkout|commerce|pos-|erp|inventory|supply/, "commerce"],
  [/cost|price|pricing|budget|rate|quote|cheap|afford|roi|salary|estimate/, "cost"],
  [/analytic|dashboard|data|bi-|insight|report|warehouse|etl|tableau|power-bi/, "analytics"],
  [/cloud|devops|aws|azure|gcp|kubernetes|serverless|infra|migration-to-cloud|saas/, "cloud"],
  [/hire|dedicated|team|developer|engineer|staff|outsourc|offshore|nearshore|augment|bench/, "team"],
  [/mobile|app|web|software|platform|mvp|portal|api|crm|startup|product/, "code"],
]

const CITY_HINT = /new-york|london|dubai|toronto|sydney|melbourne|austin|denver|chicago|boston|seattle|miami|atlanta|dallas|houston|manchester|birmingham|edinburgh|leeds|bristol|abu-dhabi|sharjah|vancouver|calgary|montreal|ottawa|brisbane|perth|adelaide|san-|los-|city|-hub/

/** Choose an illustration that matches the page's subject. */
export function sceneFor(slug: string, matrix?: string): SceneKind {
  const s = (slug || "").toLowerCase()
  if (matrix === "city-hub") return "city"
  for (const [re, kind] of SCENE_RULES) {
    if (re.test(s)) return kind
  }
  if (matrix === "city-hub" || CITY_HINT.test(s)) return "city"
  if (matrix === "migration-rescue") return "migration"
  if (matrix === "compliance-industry") return "compliance"
  if (matrix === "cost-pricing") return "cost"
  const all: SceneKind[] = ["code", "cloud", "ai", "analytics", "team", "city"]
  return all[hashString(s) % all.length]
}
