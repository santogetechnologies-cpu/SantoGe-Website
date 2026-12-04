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
  // Analogous, restrained palettes with dark-slate deep tones for a premium, corporate feel.
  { name: "crimson", a: "#D92D3A", b: "#EF5466", c: "#FBB4BC", ink: "#B4202C", deep: "#15161D", soft: "#FDF3F4" },
  { name: "indigo", a: "#4F46E5", b: "#7468F0", c: "#C7D2FE", ink: "#4338CA", deep: "#131530", soft: "#F3F3FE" },
  { name: "ocean", a: "#2563EB", b: "#3F8EF2", c: "#BFDBFE", ink: "#1D4ED8", deep: "#0E1729", soft: "#F0F5FF" },
  { name: "teal", a: "#0D9488", b: "#14B8A6", c: "#99F6E4", ink: "#0F766E", deep: "#0C1D20", soft: "#EFFAF8" },
  { name: "violet", a: "#7C3AED", b: "#9B6BF6", c: "#DDD6FE", ink: "#6D28D9", deep: "#171230", soft: "#F6F2FF" },
  { name: "emerald", a: "#059669", b: "#10B981", c: "#A7F3D0", ink: "#047857", deep: "#0C1C17", soft: "#EFFAF5" },
  { name: "sky", a: "#0284C7", b: "#0EA5E9", c: "#BAE6FD", ink: "#0369A1", deep: "#0C1824", soft: "#EFF8FD" },
  { name: "rose", a: "#E11D48", b: "#F43F5E", c: "#FECDD3", ink: "#BE123C", deep: "#1A1318", soft: "#FFF2F4" },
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

export type InterfaceKind = "analytics" | "ai" | "commerce" | "devops" | "compliance" | "sprint"

/** which live software interface best illustrates a page's subject */
export function interfaceForScene(scene: SceneKind): InterfaceKind {
  const map: Record<SceneKind, InterfaceKind> = {
    analytics: "analytics",
    cost: "analytics",
    ai: "ai",
    commerce: "commerce",
    code: "devops",
    migration: "devops",
    cloud: "devops",
    compliance: "compliance",
    city: "sprint",
    team: "sprint",
  }
  return map[scene] || "analytics"
}

/** interface choice for hub / static pages, keyed by first path segment */
export function interfaceForPath(pathname: string): InterfaceKind {
  const seg = (pathname || "/").split("/").filter(Boolean)
  const first = seg[0] || ""
  const fixed: Record<string, InterfaceKind> = {
    pricing: "analytics",
    "cost-estimator": "analytics",
    "roi-calculator": "analytics",
    reports: "analytics",
    compare: "analytics",
    tools: "devops",
    tech: "devops",
    services: "devops",
    "how-we-work": "sprint",
    "hire-developers": "sprint",
    careers: "sprint",
    about: "sprint",
    "why-santoge": "sprint",
    industries: "compliance",
    "security-compliance": "compliance",
    "services-industries": "compliance",
    niches: "ai",
    blog: "ai",
    solutions: "commerce",
    "case-studies": "analytics",
  }
  if (seg.length > 1) return interfaceForScene(sceneFor(seg[seg.length - 1]))
  return fixed[first] || interfaceForScene(sceneFor(first))
}
