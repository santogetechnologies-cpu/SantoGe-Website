/**
 * Page illustrations: one animated isometric SVG per URL.
 *
 * The path decides the subject (a city, a clinic, a migration…), an accessory
 * (the service being sold) and a seed for the arrangement, so every page gets
 * its own drawing that is stable across requests. Output is a plain string,
 * served by app/art/[...path]/route.ts and shown through <img>, which keeps
 * the drawings out of the page HTML and lets the browser lazy-load them.
 *
 * Palette: warm white, ink and SantoGe red only, matching the site.
 */

/* ───────────────────────── projection and primitives ───────────────────────── */

const K = 29
const C = 0.866 * K
const S = 0.5 * K
const n = (v: number) => String(Math.round(v * 100) / 100)
const px = (x: number, y: number) => 480 + (x - y) * C
const py = (x: number, y: number, z = 0) => 352 + (x + y - 12) * S - z * K
const pt = (x: number, y: number, z = 0) => `${n(px(x, y))} ${n(py(x, y, z))}`

type Mat = [top: string, left: string, right: string, line: string]
const W: Mat = ["#ffffff", "#f1efe9", "#dfdcd3", "#cbc8bd"]
const G: Mat = ["#e9e6de", "#d8d4ca", "#c4c0b4", "#b1ada0"]
const I: Mat = ["#3a3a3a", "#1d1d1d", "#111111", "#000000"]
const R: Mat = ["#f4524a", "#e01e1e", "#b51515", "#a01010"]

const poly = (pts: string[], fill: string, line = "", extra = "") =>
  `<path d="M${pts.join("L")}Z" fill="${fill}"${line ? ` stroke="${line}"` : ""}${extra}/>`

function box(x: number, y: number, z: number, w: number, d: number, h: number, m: Mat): string {
  const t = z + h
  return (
    poly([pt(x, y + d, t), pt(x + w, y + d, t), pt(x + w, y + d, z), pt(x, y + d, z)], m[1], m[3]) +
    poly([pt(x + w, y, t), pt(x + w, y + d, t), pt(x + w, y + d, z), pt(x + w, y, z)], m[2], m[3]) +
    poly([pt(x, y, t), pt(x + w, y, t), pt(x + w, y + d, t), pt(x, y + d, t)], m[0], m[3])
  )
}

/** draw flat artwork (in grid units, y down) on a face of a box */
const onLeft = (x: number, yFront: number, zTop: number, s: string) => `<g transform="matrix(${n(C)} ${n(S)} 0 ${K} ${pt(x, yFront, zTop)})">${s}</g>`
const onRight = (xFront: number, yFar: number, zTop: number, s: string) => `<g transform="matrix(${n(C)} ${n(-S)} 0 ${K} ${pt(xFront, yFar, zTop)})">${s}</g>`
const onTop = (x: number, y: number, z: number, s: string) => `<g transform="matrix(${n(C)} ${n(S)} ${n(-C)} ${n(S)} ${pt(x, y, z)})">${s}</g>`

const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0, cls = "", dl = 0) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${rx}"` : ""} fill="${fill}"${cls ? ` class="${cls}" style="animation-delay:-${n(dl)}s"` : ""}/>`

const shadow = (x: number, y: number, w: number, d: number, h: number) => {
  const l = Math.min(2.2, h * 0.45)
  return poly([pt(x + w, y), pt(x + w + l, y + l * 0.15), pt(x + w + l, y + d + l * 0.15), pt(x + w, y + d)], "#111", "", ' opacity=".07"')
}

function cyl(x: number, y: number, z: number, r: number, h: number, m: Mat): string {
  const rx = r * K * 1.2247
  const ry = r * K * 0.7071
  const cx = px(x, y)
  const a = py(x, y, z + h)
  const b = py(x, y, z)
  return (
    `<path d="M${n(cx - rx)} ${n(a)}V${n(b)}A${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(b)}V${n(a)}Z" fill="${m[1]}" stroke="${m[3]}"/>` +
    `<path d="M${n(cx + rx * 0.25)} ${n(a)}V${n(b + ry * 0.97)}A${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(b)}V${n(a)}Z" fill="${m[2]}"/>` +
    `<ellipse cx="${n(cx)}" cy="${n(a)}" rx="${n(rx)}" ry="${n(ry)}" fill="${m[0]}" stroke="${m[3]}"/>`
  )
}

const floatG = (s: string, delay: number) => `<g class="fl" style="animation-delay:-${n(delay)}s">${s}</g>`
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/* ───────────────────────── context ───────────────────────── */

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

class Ctx {
  private a: number
  private items: Array<[number, string]> = []
  floor = ""
  /** half of the drawings are shown mirrored; text and interface panels are flipped back */
  readonly mirror: boolean
  constructor(
    seed: string,
    readonly symbol: string,
  ) {
    this.a = hash(seed)
    this.mirror = this.r() < 0.5
  }
  /** keep artwork on a standing face readable when mirrored */
  face = (w: number, s: string) => (this.mirror ? `<g transform="translate(${n(w)} 0) scale(-1 1)">${s}</g>` : s)
  /** keep text on a horizontal face readable when mirrored */
  flat = (s: string) => (this.mirror ? `<g transform="matrix(0 1 1 0 0 0)">${s}</g>` : s)
  r = () => {
    this.a = (this.a + 0x6d2b79f5) | 0
    let t = Math.imul(this.a ^ (this.a >>> 15), 1 | this.a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  num = (lo: number, hi: number) => lo + this.r() * (hi - lo)
  int = (lo: number, hi: number) => Math.floor(this.num(lo, hi + 1))
  pick = <T,>(l: readonly T[]): T => l[Math.floor(this.r() * l.length)]
  chance = (p: number) => this.r() < p
  /** add a prop; props are painted back to front by the depth of their footprint centre */
  put(x: number, y: number, s: string) {
    this.items.push([x + y, s])
  }
  ground(s: string) {
    this.floor += s
  }
  paint() {
    return this.floor + this.items.sort((p, q) => p[0] - q[0]).map((i) => i[1]).join("")
  }
  /** dashed route on the floor with a packet running along it */
  route(pts: Array<[number, number]>, red = true, z = 0) {
    const d = `M${pts.map((p) => pt(p[0], p[1], z)).join("L")}`
    const dur = n(this.num(4, 7.5))
    this.ground(
      `<path d="${d}" fill="none" stroke="${red ? "#e01e1e" : "#a9a8a2"}" stroke-width="2" stroke-linejoin="round" class="da"/>` +
        `<circle r="5" fill="${red ? "#e01e1e" : "#111"}" class="pk"><animateMotion dur="${dur}s" begin="-${n(this.num(0, 4))}s" repeatCount="indefinite" path="${d}"/></circle>`,
    )
  }
}

/* ───────────────────────── props (placed by footprint corner) ───────────────────────── */

function windows(c: Ctx, w: number, h: number, lit: number, dark: boolean) {
  const cols = Math.max(1, Math.round(w / 0.42))
  const rows = Math.max(1, Math.floor((h - 0.3) / 0.55))
  const cw = w / cols
  let d = ""
  let on = ""
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = i * cw + cw * 0.24
      const y = 0.26 + j * 0.55
      if (c.chance(lit)) on += rect(x, y, cw * 0.52, 0.3, "#e01e1e", 0, "bl", c.num(0, 5))
      else d += `M${n(x)} ${n(y)}h${n(cw * 0.52)}v.3h${n(-cw * 0.52)}z`
    }
  return `<path d="${d || "M0 0"}" fill="${dark ? "#fff" : "#111"}" opacity="${dark ? 0.32 : 0.2}"/>${on}`
}

function tower(c: Ctx, x: number, y: number, w: number, d: number, h: number, m: Mat) {
  const dark = m === I || m === R
  let s = shadow(x, y, w, d, h) + box(x, y, 0, w, d, h, m)
  s += onLeft(x, y + d, h, windows(c, w, h, m === R ? 0 : 0.05, dark))
  s += onRight(x + w, y + d, h, windows(c, d, h, 0, dark))
  const roof = c.r()
  if (roof < 0.35 && w > 0.9) s += box(x + w * 0.25, y + d * 0.25, h, w * 0.5, d * 0.5, 0.3, m)
  else if (roof < 0.5 && h > 2.5) {
    const top = h + 1.1
    s += `<path d="M${pt(x + w / 2, y + d / 2, h)}L${pt(x + w / 2, y + d / 2, top)}" stroke="#111" stroke-width="2"/><circle cx="${n(px(x + w / 2, y + d / 2))}" cy="${n(py(x + w / 2, y + d / 2, top))}" r="4" fill="#e01e1e" class="pu"/>`
  }
  c.put(x + w / 2, y + d / 2, s)
}

function tree(c: Ctx, x: number, y: number) {
  const h = c.num(0.7, 1.15)
  const cx = px(x, y)
  c.put(
    x,
    y,
    `<ellipse cx="${n(cx + 5)}" cy="${n(py(x, y))}" rx="11" ry="5" fill="#111" opacity=".07"/><path d="M${pt(x, y)}L${pt(x, y, h * 0.6)}" stroke="#8d897d" stroke-width="2"/><circle cx="${n(cx)}" cy="${n(py(x, y, h))}" r="${n(h * 11)}" fill="#dedbd1" stroke="#c3bfb2"/><circle cx="${n(cx - 3)}" cy="${n(py(x, y, h) - 3)}" r="${n(h * 5.5)}" fill="#efede6"/>`,
  )
}

function house(c: Ctx, x: number, y: number, w: number, d: number, h: number, roof: Mat) {
  const t = h + w * 0.55
  const m = x + w / 2
  c.put(
    m,
    y + d / 2,
    shadow(x, y, w, d, h) +
      box(x, y, 0, w, d, h, W) +
      poly([pt(x, y + d, h), pt(m, y + d, t), pt(x + w, y + d, h)], W[1], W[3]) +
      poly([pt(m, y, t), pt(m, y + d, t), pt(x + w + 0.12, y + d + 0.1, h - 0.1), pt(x + w + 0.12, y, h - 0.1)], roof[1], roof[3]) +
      onLeft(x, y + d, h, rect(w * 0.14, h * 0.25, w * 0.24, h * 0.35, "#c9c6bb") + rect(w * 0.58, h * 0.3, w * 0.24, h * 0.7, c.chance(0.5) ? "#111" : "#e01e1e")) +
      onRight(x + w, y + d, h, rect(d * 0.2, h * 0.3, d * 0.22, h * 0.35, "#b7b3a6") + rect(d * 0.6, h * 0.3, d * 0.22, h * 0.35, "#b7b3a6")),
  )
}

/** a browser / dashboard panel standing on the floor, facing left-front */
function panel(c: Ctx, x: number, y: number, w: number, h: number, kind: "code" | "chart" | "list" | "check" | "design" | "map", z = 0.25, dark = false) {
  const bg = dark ? "#161616" : "#fff"
  const ln = dark ? "#4a4a4a" : "#dcd9d0"
  let s = rect(0.12, 0.12, w - 0.24, h - 0.24, bg, 0.08) + [0, 1, 2].map((i) => `<circle cx="${n(0.32 + i * 0.2)}" cy=".33" r=".06" fill="${i ? ln : "#e01e1e"}"/>`).join("")
  const L = 0.32
  const iw = w - 0.64
  const T = 0.62
  const ih = h - T - 0.3
  if (kind === "code") {
    const rows = Math.floor(ih / 0.27)
    for (let i = 0; i < rows; i++) {
      const ind = c.int(0, 2) * 0.22
      const a = c.num(0.25, 0.6) * (iw - ind)
      s += rect(L + ind, T + i * 0.27, a, 0.1, c.chance(0.28) ? "#e01e1e" : dark ? "#8b8b8b" : "#111", 0.05, "ty", c.num(0, 6))
      if (c.chance(0.55)) s += rect(L + ind + a + 0.1, T + i * 0.27, (iw - ind - a) * c.num(0.3, 0.8), 0.1, ln, 0.05)
    }
  } else if (kind === "chart") {
    const bars = c.int(5, 8)
    const bw = iw / bars
    const hot = c.int(1, bars - 1)
    for (let i = 0; i < bars; i++) {
      const bh = ih * c.num(0.2, 0.55 + (i / bars) * 0.4)
      s += `<rect x="${n(L + i * bw)}" y="${n(T + ih - bh)}" width="${n(bw * 0.62)}" height="${n(bh)}" fill="${i === hot ? "#e01e1e" : dark ? "#6a6a6a" : i % 2 ? "#d5d2c8" : "#111"}" class="gr" style="animation-delay:-${n(i * 0.35)}s"/>`
    }
  } else if (kind === "list" || kind === "check") {
    const rows = Math.max(2, Math.floor(ih / 0.42))
    for (let i = 0; i < rows; i++) {
      const y0 = T + i * 0.42
      const done = c.chance(0.7)
      s +=
        kind === "check"
          ? rect(L, y0, 0.24, 0.24, done ? "#e01e1e" : ln, 0.06) + (done ? `<path d="M${n(L + 0.06)} ${n(y0 + 0.12)}l.05 .05l.08-.1" fill="none" stroke="#fff" stroke-width=".04" pathLength="1" class="dw" style="animation-delay:-${n(i * 0.5)}s"/>` : "")
          : `<circle cx="${n(L + 0.12)}" cy="${n(y0 + 0.12)}" r=".12" fill="${done ? "#111" : "#e01e1e"}"/>`
      s += rect(L + 0.38, y0 + 0.03, (iw - 0.4) * c.num(0.4, 0.9), 0.08, dark ? "#9a9a9a" : "#111", 0.04) + rect(L + 0.38, y0 + 0.17, (iw - 0.4) * c.num(0.25, 0.6), 0.06, ln, 0.03)
    }
  } else if (kind === "design") {
    const mx = L + iw * c.num(0.35, 0.65)
    s +=
      rect(L, T, iw * 0.3, ih * 0.42, "#e01e1e", 0.06) + rect(L + iw * 0.36, T, iw * 0.64, ih * 0.18, ln, 0.05) +
      `<path d="M${n(L)} ${n(T + ih)}C${n(mx)} ${n(T + ih)} ${n(mx)} ${n(T + ih * 0.4)} ${n(L + iw)} ${n(T + ih * 0.35)}" fill="none" stroke="#111" stroke-width=".05" pathLength="1" class="dw"/>` +
      [[L, T + ih], [L + iw, T + ih * 0.35]].map(([a, b]) => rect(a - 0.07, b - 0.07, 0.14, 0.14, "#fff", 0.02).replace("/>", ' stroke="#e01e1e" stroke-width=".04"/>')).join("")
  } else {
    for (let i = 0; i < 26; i++) s += `<circle cx="${n(L + c.r() * iw)}" cy="${n(T + c.r() * ih)}" r=".05" fill="${ln}"/>`
    s += `<circle cx="${n(L + c.num(0.2, 0.8) * iw)}" cy="${n(T + c.num(0.2, 0.8) * ih)}" r=".12" fill="#e01e1e" class="pu"/>`
  }
  const m = dark ? I : W
  c.put(x + w / 2, y + 0.2, shadow(x, y, w, 0.3, h) + box(x + w * 0.3, y, 0, w * 0.4, 0.3, z, G) + box(x, y, z, w, 0.22, h, m) + onLeft(x, y + 0.22, z + h, c.face(w, s)))
}

/** a phone lying on the floor with its interface layers lifted off the glass */
function phone(c: Ctx, x: number, y: number, w: number, layers = 3) {
  const d = w * 1.95
  let s = shadow(x, y, w, d, 0.6) + box(x, y, 0, w, d, 0.28, I)
  s += onTop(x, y, 0.28, rect(w * 0.06, w * 0.06, w * 0.88, d - w * 0.12, "#fff", w * 0.1) + rect(w * 0.38, w * 0.12, w * 0.24, w * 0.06, "#111", w * 0.03))
  for (let i = 0; i < layers; i++) {
    const y0 = d * (0.13 + (i * 0.8) / layers)
    const h = (d * 0.7) / layers
    const red = i === layers - 1 - c.int(0, 1)
    const body =
      rect(w * 0.13, y0, w * 0.74, h, red ? "#e01e1e" : "#fff", 0.1).replace("/>", ` stroke="${red ? "#b51515" : "#cbc8bd"}" stroke-width=".03"/>`) +
      rect(w * 0.21, y0 + h * 0.22, w * c.num(0.2, 0.45), h * 0.14, red ? "#fff" : "#111", 0.04) +
      rect(w * 0.21, y0 + h * 0.52, w * c.num(0.3, 0.55), h * 0.1, red ? "#ffb3ae" : "#d5d2c8", 0.03)
    s += onTop(x, y, 0.3, rect(w * 0.13, y0, w * 0.74, h, "#111", 0.1).replace("/>", ' opacity=".08"/>')) + floatG(onTop(x, y, 0.75 + i * 0.35, body), i * 1.3 + c.r())
  }
  c.put(x + w / 2, y + d / 2, s)
}

function rack(c: Ctx, x: number, y: number, h: number, m: Mat = I) {
  let leds = ""
  for (let i = 0; i < Math.floor(h / 0.42); i++) {
    leds += rect(0.12, 0.14 + i * 0.42, 1.06, 0.28, m === I ? "#2c2c2c" : "#fff", 0.03)
    for (let j = 0; j < 4; j++) leds += `<circle cx="${n(0.26 + j * 0.16)}" cy="${n(0.28 + i * 0.42)}" r=".045" fill="${c.chance(0.4) ? "#e01e1e" : m === I ? "#777" : "#bbb7ab"}" class="bl" style="animation-delay:-${n(c.num(0, 4))}s"/>`
  }
  c.put(x + 0.65, y + 0.6, shadow(x, y, 1.3, 1.2, h) + box(x, y, 0, 1.3, 1.2, h, m) + onLeft(x, y + 1.2, h, leds))
}

function database(c: Ctx, x: number, y: number, r: number, tiers: number) {
  const hot = c.int(0, tiers - 1)
  let s = `<ellipse cx="${n(px(x, y) + 12)}" cy="${n(py(x, y) + 3)}" rx="${n(r * K * 1.35)}" ry="${n(r * K * 0.75)}" fill="#111" opacity=".07"/>`
  for (let i = 0; i < tiers; i++) s += cyl(x, y, i * 0.72, r, 0.6, i === hot ? R : i % 2 ? G : W)
  c.put(x, y, s)
}

function coins(c: Ctx, x: number, y: number, count: number, m: Mat) {
  let s = ""
  for (let i = 0; i < count; i++) s += cyl(x + c.num(-0.05, 0.05), y + c.num(-0.05, 0.05), i * 0.2, 0.52, 0.17, m)
  const z = count * 0.2 + 0.02
  s += onTop(x, y, z, c.flat(`<text y=".2" text-anchor="middle" font-size="${n(0.68 / Math.max(1.2, c.symbol.length * 0.8))}" font-weight="700" font-family="Arial,sans-serif" fill="${m === W ? "#e01e1e" : "#fff"}">${esc(c.symbol)}</text>`))
  c.put(x, y, s)
}

function gear(c: Ctx, x: number, y: number, z: number, r: number, m: Mat, dir = 1) {
  const t = Math.round(r * 9)
  let d = ""
  for (let i = 0; i < t * 2; i++) {
    const q = i % 2 ? r : r * 0.8
    for (const o of [-0.4, 0.4]) {
      const a = ((i + o) / (t * 2)) * Math.PI * 2
      d += `${d ? "L" : "M"}${n(Math.cos(a) * q)} ${n(Math.sin(a) * q)}`
    }
  }
  const g = (fill: string) => `<g><path d="${d}Z" fill="${fill}"/><animateTransform attributeName="transform" type="rotate" from="0" to="${dir * 360}" dur="${n(14 * r + 6)}s" repeatCount="indefinite"/></g>`
  return onTop(x, y, z, g(m[2])) + onTop(x, y, z + 0.12, g(m[2])) + onTop(x, y, z + 0.24, g(m[0])) + onTop(x, y, z + 0.25, `<circle r="${n(r * 0.3)}" fill="${m[2]}"/>`)
}

function chip(c: Ctx, x: number, y: number, w: number, z = 0, label = "AI") {
  let s = ""
  for (let i = 0; i < 5; i++) {
    const o = w * (0.14 + i * 0.18)
    s += `<path d="M${pt(x + o, y + w, z + 0.1)}L${pt(x + o, y + w + 0.45, z + 0.1)}M${pt(x + w, y + o, z + 0.1)}L${pt(x + w + 0.45, y + o, z + 0.1)}M${pt(x + o, y, z + 0.1)}L${pt(x + o, y - 0.45, z + 0.1)}M${pt(x, y + o, z + 0.1)}L${pt(x - 0.45, y + o, z + 0.1)}" stroke="#8d897d" stroke-width="3"/>`
  }
  s += box(x, y, z, w, w, 0.4, I) + floatG(box(x + w * 0.22, y + w * 0.22, z + 0.62, w * 0.56, w * 0.56, 0.36, R) + onTop(x + w / 2, y + w / 2, z + 0.99, c.flat(`<text y="${n(w * 0.09)}" text-anchor="middle" font-size="${n(w * 0.25)}" font-weight="700" font-family="Arial,sans-serif" fill="#fff">${label}</text>`)), c.num(0, 5))
  c.put(x + w / 2, y + w / 2, s)
}

function person(c: Ctx, x: number, y: number, m: Mat, z = 0) {
  const X = px(x, y)
  const Y = py(x, y, z)
  c.put(
    x,
    y + 0.01,
    `<g class="fl" style="animation-delay:-${n(c.num(0, 6))}s;animation-duration:${n(c.num(4, 7))}s"><path d="M${n(X - 11)} ${n(Y)}v-20a11 13 0 0 1 22 0v20a11 5 0 0 1-22 0z" fill="${m[1]}" stroke="${m[3]}"/><path d="M${n(X + 3)} ${n(Y + 5)}v-37a11 13 0 0 1 8 12v20a11 5 0 0 1-8 5z" fill="${m[2]}"/><circle cx="${n(X)}" cy="${n(Y - 43)}" r="9" fill="${m === W ? "#fff" : m[0]}" stroke="${m[3]}"/></g>`,
  )
}

function shieldPanel(c: Ctx, x: number, y: number, w: number, h: number) {
  const s = `<g transform="translate(${n(w / 2)} ${n(h * 0.48)}) scale(${n(w * 0.32)})"><path d="M0-1.1C.4-.8.7-.75 1-.72C1.02.2.7.85 0 1.2C-.7.85-1.02.2-1-.72C-.7-.75-.4-.8 0-1.1Z" fill="#e01e1e"/><path d="M-.42.02L-.1.36L.48-.32" fill="none" stroke="#fff" stroke-width=".2" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="dw"/></g>`
  c.put(x + w / 2, y + 0.3, shadow(x, y, w, 0.6, h) + box(x, y, 0, w, 0.6, h, W) + onLeft(x, y + 0.6, h, c.face(w, s)))
}

function docs(c: Ctx, x: number, y: number, w: number, count: number) {
  let s = shadow(x, y, w, w * 1.3, 0.5)
  for (let i = 0; i < count; i++) {
    const o = c.num(-0.14, 0.14)
    s += box(x + o, y - o, i * 0.13, w, w * 1.3, 0.09, i === count - 2 ? R : W)
  }
  let lines = rect(w * 0.12, w * 0.14, w * 0.4, w * 0.09, "#e01e1e", 0.03)
  for (let i = 0; i < 5; i++) lines += rect(w * 0.12, w * (0.36 + i * 0.16), w * c.num(0.4, 0.76), w * 0.05, "#b7b3a6", 0.02)
  s += onTop(x, y, count * 0.13 + 0.02, rect(0, 0, w, w * 1.3, "#fff").replace("/>", ' stroke="#cbc8bd" stroke-width=".03"/>') + lines)
  c.put(x + w / 2, y + w * 0.65, s)
}

function cloudShape(c: Ctx, x: number, y: number, z: number, s = 1) {
  const X = px(x, y)
  const Y = py(x, y, z)
  c.put(
    x + 4,
    y + 4,
    `<path d="M${n(X)} ${n(Y + 20)}V${n(py(x, y))}" stroke="#e01e1e" stroke-width="2" class="da"/>` +
      floatG(`<g transform="translate(${n(X)} ${n(Y)}) scale(${n(s)})"><path d="M-58 26a24 24 0 0 1 2-48a34 34 0 0 1 64-14a28 28 0 0 1 44 20a21 21 0 0 1 4 42z" fill="#dfdcd3" transform="translate(5 8)"/><path d="M-58 26a24 24 0 0 1 2-48a34 34 0 0 1 64-14a28 28 0 0 1 44 20a21 21 0 0 1 4 42z" fill="#fff" stroke="#cbc8bd"/><circle cx="0" cy="-2" r="7" fill="#e01e1e" class="pu"/></g>`, c.num(0, 5)),
  )
}

function truck(c: Ctx, x: number, y: number) {
  const s =
    shadow(x, y, 2.7, 1, 1.2) +
    [0.45, 2.1].map((o) => `<ellipse cx="${n(px(x + o, y + 1))}" cy="${n(py(x + o, y + 1, 0.1))}" rx="7" ry="9" fill="#111"/>`).join("") +
    box(x, y, 0.25, 1.85, 1, 1.25, W) +
    onLeft(x, y + 1, 1.5, rect(0.2, 0.5, 1.45, 0.16, "#e01e1e")) +
    box(x + 1.92, y + 0.06, 0.25, 0.72, 0.88, 0.85, R) +
    onRight(x + 2.64, y + 0.94, 1.1, rect(0.12, 0.12, 0.64, 0.3, "#111", 0.04))
  c.put(x + 1.35, y + 0.5, `<g class="dr" style="animation-delay:-${n(c.num(0, 6))}s">${s}</g>`)
}

function turbine(c: Ctx, x: number, y: number, h: number) {
  const X = px(x, y)
  const Y = py(x, y, h)
  const L = h * 10
  const blade = (a: number) => `<path d="M0 0C6-${n(L * 0.3)} 4-${n(L * 0.7)} 0-${n(L)}C-3-${n(L * 0.6)}-3-${n(L * 0.3)} 0 0Z" transform="rotate(${a})" fill="#fff" stroke="#b1ada0"/>`
  c.put(
    x,
    y,
    `<path d="M${n(X - 4)} ${n(py(x, y))}L${n(X - 1.5)} ${n(Y)}h3L${n(X + 4)} ${n(py(x, y))}Z" fill="#efede6" stroke="#b1ada0"/><g transform="translate(${n(X)} ${n(Y)})"><g>${blade(0)}${blade(120)}${blade(240)}<animateTransform attributeName="transform" type="rotate" from="${c.int(0, 119)}" to="${c.int(0, 119) + 360}" dur="${n(c.num(6, 11))}s" repeatCount="indefinite"/></g><circle r="4.5" fill="#e01e1e"/></g>`,
  )
}

function parcel(c: Ctx, x: number, y: number, z: number, w: number, m: Mat = W) {
  return box(x, y, z, w, w, w * 0.8, m) + onTop(x, y, z + w * 0.8 + 0.01, rect(w * 0.4, 0, w * 0.2, w, m === W ? "#e01e1e" : "#fff"))
}

/** conveyor belt along x with parcels riding it */
function conveyor(c: Ctx, x: number, y: number, len: number, count: number) {
  const step = len / count
  let s = shadow(x, y, len, 1, 0.5) + box(x, y, 0.15, len, 1, 0.35, I)
  let ride = ""
  for (let i = 0; i < count; i++) ride += parcel(c, x + i * step + 0.15, y + 0.2, 0.52, c.num(0.45, 0.62), c.chance(0.3) ? R : c.chance(0.5) ? G : W)
  s += `<g>${ride}<animateTransform attributeName="transform" type="translate" values="0 0;${n(step * 0.5 * C)} ${n(step * 0.5 * S)};0 0" dur="${n(c.num(5, 8))}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .2 1;.4 0 .2 1"/></g>`
  c.put(x + len / 2, y + 0.5, s)
}

/* ───────────────────────── subjects: occupy roughly 0–12 with x+y ≤ 14 behind the accessory ───────────────────────── */

type Scene = (c: Ctx) => void

const SCENES: Record<string, Scene> = {
  city(c) {
    const river = c.chance(0.45) ? c.int(2, 4) : -1
    const cell = 2.05
    const lx = c.int(1, 3)
    const ly = c.int(0, 2)
    if (river >= 0) {
      const y = 0.5 + river * cell
      c.ground(poly([pt(0, y), pt(12, y), pt(12, y + 1.5), pt(0, y + 1.5)], "#e6e9ea") + [0.4, 0.8, 1.15].map((o) => `<path d="M${pt(0.4 + o * 2, y + o)}L${pt(9 + o * 2, y + o)}" stroke="#fff" stroke-width="2" class="da"/>`).join(""))
    }
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        if (j === river || (i >= 3 && j >= 3)) continue
        const x = 0.6 + i * cell
        const y = 0.6 + j * cell
        const back = 1 - (i + j) / 9
        if (i === lx && j === ly) tower(c, x, y, 1.35, 1.35, c.num(4.3, 5.4), R)
        else if (c.chance(0.14)) { tree(c, x + 0.4, y + 0.5); tree(c, x + 1.1, y + 0.9) }
        else tower(c, x, y, c.num(1.05, 1.55), c.num(1.05, 1.55), 0.7 + back * c.num(1.2, 3.8), c.chance(0.2) ? I : c.chance(0.3) ? G : W)
      }
    c.route([[0.2, 2.45], [12, 2.45]])
    c.route([[2.45, 0.2], [2.45, 12]], false)
  },
  health(c) {
    const w = c.num(3, 4)
    const h = c.num(2.4, 3.3)
    tower(c, 1, 1.2, 2, w + 1.4, h * 0.65, W)
    const x = 3.2
    const s = shadow(x, 1.6, w, w, h) + box(x, 1.6, 0, w, w, h, W) + onLeft(x, 1.6 + w, h, windows(c, w, h * 0.55, 0.06, false) + rect(w / 2 - 0.2, h * 0.62, 0.4, 1, "#e01e1e", 0.05) + rect(w / 2 - 0.5, h * 0.62 + 0.3, 1, 0.4, "#e01e1e", 0.05)) + onRight(x + w, 1.6 + w, h, windows(c, w, h, 0, false)) + box(x + w * 0.3, 1.6 + w * 0.3, h, w * 0.4, w * 0.4, 0.3, R)
    c.put(x + w / 2, 1.6 + w / 2, s)
    const y = c.num(7.8, 9)
    let d = `M${pt(0.6, y)}`
    for (let a = 1.4; a < 7; a += 1.9) d += `L${pt(a, y)}L${pt(a + 0.25, y, 0.5)}L${pt(a + 0.55, y, -0.6)}L${pt(a + 0.85, y, c.num(1.2, 1.9))}L${pt(a + 1.15, y, -0.3)}L${pt(a + 1.35, y)}`
    c.put(3, y + 2, `<path d="${d}L${pt(8, y)}" fill="none" stroke="#e01e1e" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" class="dw"/>`)
    for (let i = 0; i < 3; i++) tree(c, 0.7 + i * 1.1, 6.9)
    person(c, 8.4, c.num(3, 5), W); person(c, 9.2, c.num(1.6, 2.8), R)
  },
  fintech(c) {
    const cols = c.int(4, 6)
    const cw = 5.4 / cols
    let s = shadow(1.2, 1, 6, 3.6, 2.6) + box(1.2, 1, 0, 6, 3.6, 0.35, G) + box(1.6, 1.4, 0.35, 5.2, 2.4, 1.9, W)
    for (let i = 0; i < cols; i++) s += cyl(1.75 + i * cw + 0.2, 4.2, 0.35, 0.17, 1.9, i === 1 ? R : W)
    s += box(1.3, 1.1, 2.25, 5.8, 3.4, 0.3, W) + poly([pt(1.3, 4.5, 2.55), pt(4.2, 4.5, 3.8), pt(7.1, 4.5, 2.55)], "#f1efe9", "#cbc8bd") + poly([pt(4.2, 1.1, 3.8), pt(4.2, 4.5, 3.8), pt(7.1, 4.5, 2.55), pt(7.1, 1.1, 2.55)], "#1d1d1d", "#000")
    c.put(4.2, 2.8, s)
    for (let i = 0; i < c.int(3, 4); i++) coins(c, 8.6 + (i % 2) * 1.35, 1.2 + i * 1.15, c.int(2, 9), c.pick([W, R, I]))
    const card = (x: number, y: number, z: number, m: Mat) => floatG(box(x, y, z, 3, 1.9, 0.08, m) + onTop(x, y, z + 0.09, rect(0.25, 0.3, 0.5, 0.36, m === W ? "#e01e1e" : "#fff", 0.06) + rect(0.25, 1.3, 1.5, 0.14, m === W ? "#b7b3a6" : "#fff", 0.04)), c.num(0, 5))
    const [a, b] = c.chance(0.5) ? [R, I] : [I, R]
    c.put(3.5, 8, card(1.6, 7.4, 0.3, a) + card(2.2 + c.r(), 6.7, 0.95, b))
    c.route([[4.2, 5], [4.2, 6.3], [9.2, 6.3], [9.2, 5.6]])
  },
  commerce(c) {
    const w = c.num(4.2, 5.4)
    const h = c.num(2, 2.5)
    let aw = ""
    const st = c.int(6, 9)
    for (let i = 0; i < st; i++) aw += poly([pt(1.2 + (i * w) / st, 5, h), pt(1.2 + ((i + 1) * w) / st, 5, h), pt(1.2 + ((i + 1) * w) / st, 5.9, h - 0.75), pt(1.2 + (i * w) / st, 5.9, h - 0.75)], i % 2 ? "#fff" : "#e01e1e", "#a01010")
    c.put(1.2 + w / 2, 3.3, shadow(1.2, 1.4, w, 3.6, h) + box(1.2, 1.4, 0, w, 3.6, h, W) + onLeft(1.2, 5, h, rect(0.35, 0.8, w * 0.48, h - 1.05, "#d5d2c8", 0.05) + rect(w * 0.66, 0.8, w * 0.24, h - 0.8, "#111", 0.04)) + onRight(1.2 + w, 5, h, windows(c, 3.6, h * 0.6, 0, false)) + box(1.2 + w * 0.2, 2, h, w * 0.6, 1.2, 0.7, I) + aw)
    conveyor(c, 7.4, c.num(1.2, 2), 4, c.int(3, 4))
    for (let i = 0; i < 6; i++) { const x = c.num(7.6, 10.2); const y = 3.6 + (i % 3) * 1; c.put(x, y, shadow(x, y, 0.7, 0.7, 0.6) + parcel(c, x, y, 0, c.num(0.55, 0.85), c.pick([W, G, R, I]))) }
    person(c, 2.2, 7.4, I); person(c, 3.3, 7.9, W)
    c.route([[3, 6.4], [7, 6.4], [7, 2.2]])
  },
  factory(c) {
    const teeth = c.int(3, 4)
    const w = 1.5
    let s = shadow(0.9, 1, teeth * w, 4, 2) + box(0.9, 1, 0, teeth * w, 4, 1.7, W) + onLeft(0.9, 5, 1.7, windows(c, teeth * w, 1.5, 0.12, false))
    for (let i = 0; i < teeth; i++) {
      const x = 0.9 + i * w
      s += poly([pt(x, 5, 1.7), pt(x, 5, 2.6), pt(x + w, 5, 1.7)], "#f1efe9", "#cbc8bd") + poly([pt(x, 1, 2.6), pt(x, 5, 2.6), pt(x + w, 5, 1.7), pt(x + w, 1, 1.7)], i === teeth - 1 ? "#e01e1e" : "#fff", "#cbc8bd")
    }
    c.put(0.9 + (teeth * w) / 2, 3, s)
    for (let i = 0; i < c.int(1, 2); i++) {
      const x = 8 + i * 1.3
      const h = c.num(3, 4)
      const top = py(x, 1.4, h)
      c.put(x, 1.4, cyl(x, 1.4, 0, 0.36, h, i ? W : I) + [0, 1, 2].map((q) => `<circle cx="${n(px(x, 1.4))}" cy="${n(top - 6)}" r="9" fill="#d5d2c8" class="sm" style="animation-delay:-${n(q * 1.4 + i * 0.7)}s"/>`).join(""))
    }
    conveyor(c, 1, c.num(6.4, 7.2), 6, c.int(4, 5))
    c.put(9.4, 4.6, gear(c, 8.8, 4, 0.05, 1.25, R) + gear(c, 10.5, 5.2, 0.05, 0.8, I, -1))
    person(c, 8, 7, W)
  },
  logistics(c) {
    const w = c.num(4, 5)
    c.put(1 + w / 2, 2.8, shadow(1, 1, w, 3.4, 2) + box(1, 1, 0, w, 3.4, 2, W) + onLeft(1, 4.4, 2, [0, 1, 2].map((i) => rect(0.3 + (i * w) / 3, 0.7, w / 3 - 0.5, 1.3, i === 1 ? "#e01e1e" : "#c9c6bb", 0.04)).join("")) + box(0.85, 0.85, 2, w + 0.3, 3.7, 0.2, I))
    for (let i = 0; i < 3; i++) for (let j = 0; j < c.int(1, 3); j++) { const x = 7.2 + (i % 2) * 0.1; const y = 0.8 + i * 1.35; c.put(x + 1.2, y + 0.5 + j * 0.01, (j ? "" : shadow(x, y, 2.6, 1.1, 1)) + box(x, y, j * 0.95, 2.6, 1.1, 0.95, c.pick([W, R, I, G])) + onLeft(x, y + 1.1, (j + 1) * 0.95, `<path d="${[...Array(10)].map((_, q) => `M${n(0.2 + q * 0.24)} .12v.7`).join("")}" stroke="#111" stroke-width=".03" opacity=".25"/>`)) }
    truck(c, c.num(1, 2.6), c.num(6.2, 6.8))
    if (c.chance(0.6)) truck(c, 5.4, 8.2)
    const pins: Array<[number, number]> = [[0.6, 9.6], [3.5, 9.6], [5, c.num(10, 11)], [11.2, 5.6]]
    c.route([[0.6, 5.5], [11.2, 5.5], [11.2, 7.4]])
    for (const p of pins.slice(0, 2)) c.put(p[0], p[1], `<g class="fl"><path d="M${n(px(...p))} ${n(py(...p))}c-20-26-14-40 0-40s20 14 0 40z" fill="#e01e1e"/><circle cx="${n(px(...p))}" cy="${n(py(...p) - 26)}" r="5" fill="#fff"/></g>`)
  },
  homes(c) {
    tower(c, c.num(0.7, 1.2), 0.8, 1.8, 1.8, c.num(3.2, 4.4), c.pick([W, I]))
    tower(c, 3.4, 0.7, 1.5, 1.6, c.num(2, 3.1), W)
    const red = c.int(0, 5)
    for (let i = 0; i < 6; i++) house(c, 1 + (i % 3) * 2.6 + c.num(0, 0.4), 3.4 + Math.floor(i / 3) * 2.9, c.num(1.3, 1.7), c.num(1.4, 1.8), c.num(0.8, 1.2), i === red ? R : c.chance(0.5) ? I : G)
    for (let i = 0; i < 6; i++) tree(c, c.num(7.8, 11), c.num(0.8, 5.2))
    c.route([[0.4, 5.9], [8.6, 5.9], [8.6, 0.6]])
    person(c, 7.6, 9, R)
  },
  saas(c) {
    const lv = c.int(3, 4)
    let s = shadow(2, 1.6, 6, 6, 2)
    const hot = c.int(1, lv - 1)
    for (let i = 0; i < lv; i++) {
      const z = i * 1.12
      const body = box(2, 1.6, z, 6, 6, 0.24, i === hot ? R : i ? W : I)
      let mods = ""
      if (i === lv - 1) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) mods += box(2.35 + a * 1.9, 1.95 + b * 1.9, z + 0.24, 1.45, 1.45, c.num(0.25, 1.5), c.pick([W, W, G, I, R]))
      else mods = onLeft(2, 7.6, z + 0.24, [...Array(8)].map((_, q) => `<circle cx="${n(0.4 + q * 0.3)}" cy=".12" r=".05" fill="${i === hot ? "#fff" : "#e01e1e"}" class="bl" style="animation-delay:-${n(q * 0.4)}s"/>`).join(""))
      s += i ? floatG(body + mods, i * 0.5) : body + mods
    }
    c.put(5, 4.6, s)
    for (let i = 0; i < 4; i++) person(c, 9.4 + (i % 2) * 1.2, 1 + i * 1.35, c.pick([W, R, I]))
    c.route([[9, 0.8], [9, 6.2]])
    c.route([[1, 8.6], [6.5, 8.6]], false)
  },
  vault(c) {
    const w = c.num(3.6, 4.4)
    const h = c.num(3, 3.8)
    const spokes = c.int(4, 6)
    const door = `<circle cx="${n(w / 2)}" cy="${n(h / 2)}" r="1.25" fill="#fff" stroke="#111" stroke-width=".1"/><circle cx="${n(w / 2)}" cy="${n(h / 2)}" r=".95" fill="none" stroke="#e01e1e" stroke-width=".08" stroke-dasharray=".2 .14"/><g transform="translate(${n(w / 2)} ${n(h / 2)})"><g>${[...Array(spokes)].map((_, i) => `<path d="M0 0V-.72" stroke="#111" stroke-width=".12" stroke-linecap="round" transform="rotate(${n((i * 360) / spokes)})"/>`).join("")}<animateTransform attributeName="transform" type="rotate" values="0;120;120;0;0" keyTimes="0;.3;.5;.8;1" dur="9s" repeatCount="indefinite"/></g><circle r=".22" fill="#e01e1e"/></g>`
    c.put(2.4 + w / 2, 1.6 + w / 2, shadow(2.4, 1.6, w, w, h) + box(2.4, 1.6, 0, w, w, h, I) + onLeft(2.4, 1.6 + w, h, door) + onRight(2.4 + w, 1.6 + w, h, [...Array(3)].map((_, i) => rect(0.4, 0.5 + i * 0.9, w - 0.8, 0.3, "#2f2f2f", 0.05) + rect(0.4, 0.5 + i * 0.9, (w - 0.8) * c.num(0.3, 0.9), 0.3, "#e01e1e", 0.05, "ty", i * 1.5)).join("")))
    for (const q of [0.9, 1.35, 1.8]) c.ground(`<ellipse cx="${n(px(2.4 + w / 2, 1.6 + w / 2))}" cy="${n(py(2.4 + w / 2, 1.6 + w / 2))}" rx="${n(w * q * K * 0.9)}" ry="${n(w * q * K * 0.52)}" fill="none" stroke="${q === 1.35 ? "#e01e1e" : "#cbc8bd"}" stroke-width="1.6" class="da"/>`)
    shieldPanel(c, 8.2, c.num(1.4, 2.4), 2.2, 2.9)
    docs(c, c.num(0.8, 1.4), 7.4, 1.5, c.int(3, 6))
    database(c, c.num(4.4, 5.4), 8.8, 0.8, c.int(2, 3))
  },
  legal(c) {
    const cols = c.int(3, 5)
    let s = shadow(1, 1, 5.6, 3.4, 3) + [0, 1, 2].map((i) => box(1 + i * 0.2, 1 + i * 0.2, i * 0.2, 5.6 - i * 0.4, 3.6 - i * 0.4, 0.2, W)).join("") + box(1.8, 1.8, 0.6, 4, 1.4, 2.1, G)
    for (let i = 0; i < cols; i++) s += cyl(1.9 + (i * 3.8) / (cols - 1), 3.75, 0.6, 0.2, 2.1, W)
    c.put(3.8, 2.7, s + box(1.4, 1.4, 2.7, 4.8, 2.8, 0.35, W) + poly([pt(1.4, 4.2, 3.05), pt(3.8, 4.2, 4.1), pt(6.2, 4.2, 3.05)], "#e01e1e", "#a01010") + poly([pt(3.8, 1.4, 4.1), pt(3.8, 4.2, 4.1), pt(6.2, 4.2, 3.05), pt(6.2, 1.4, 3.05)], "#dfdcd3", "#cbc8bd"))
    docs(c, 1.2, 6.2, 1.9, c.int(4, 8)); docs(c, c.num(4, 4.6), 6.6, 1.5, c.int(2, 5))
    panel(c, 7.4, 2.4, 3.6, 2.7, "check"); person(c, 8.6, 5, I); person(c, 7.4, 5.6, R)
    c.route([[4, 5.3], [7, 5.3], [7, 1]])
  },
  energy(c) {
    for (let i = 0; i < c.int(3, 4); i++) turbine(c, 1.4 + i * 2.5, 1.2 + (i % 2) * 1.1, c.num(4, 5.4))
    for (let i = 0; i < 6; i++) {
      const x = 0.9 + (i % 3) * 2
      const y = 4.4 + Math.floor(i / 3) * 1.7
      c.put(x + 0.8, y + 0.6, shadow(x, y, 1.6, 1.1, 0.6) + poly([pt(x, y, 0.95), pt(x + 1.6, y, 0.95), pt(x + 1.6, y + 1.1, 0.2), pt(x, y + 1.1, 0.2)], i === 4 ? "#e01e1e" : "#1d1d1d", "#000") + `<path d="M${pt(x + 0.8, y, 0.95)}L${pt(x + 0.8, y + 1.1, 0.2)}M${pt(x, y + 0.55, 0.58)}L${pt(x + 1.6, y + 0.55, 0.58)}" stroke="#fff" stroke-width="1" opacity=".5"/>`)
    }
    rack(c, 8.6, c.num(3, 3.8), 1.9, W); rack(c, 10.1, 3.8, 1.9, I)
    c.route([[0.5, 8.3], [7.6, 8.3], [7.6, 5.6], [10.4, 5.6]])
    person(c, 2, 9.4, R); tree(c, 4, 9.6)
  },
  ai(c) {
    const cx = c.num(4.2, 5)
    const cy = c.num(3.8, 4.6)
    const pts: Array<[number, number, number]> = []
    const cnt = c.int(9, 13)
    for (let i = 0; i < cnt; i++) {
      const a = (i / cnt) * Math.PI * 2 + c.num(-0.2, 0.2)
      const q = i % 2 ? c.num(3.3, 4.1) : c.num(2.2, 2.9)
      pts.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q, c.num(0.6, 4)])
    }
    let back = ""
    let front = ""
    pts.forEach((p, i) => {
      const [x, y, z] = p
      const nx = pts[(i + 2) % cnt]
      const line = `<path d="M${pt(x, y, z)}L${pt(nx[0], nx[1], nx[2])}" stroke="#cbc8bd" stroke-width="1.4"/><path d="M${pt(cx, cy, 2)}L${pt(x, y, z)}" stroke="${i % 3 ? "#8d897d" : "#e01e1e"}" stroke-width="1.8" class="da"/>`
      const node = `<path d="M${pt(x, y, z)}V${n(py(x, y))}" stroke="#111" stroke-width="1" opacity=".13"/><ellipse cx="${n(px(x, y))}" cy="${n(py(x, y))}" rx="8" ry="4" fill="#111" opacity=".08"/>${line}<circle cx="${n(px(x, y))}" cy="${n(py(x, y, z))}" r="${n(c.num(7, 13))}" fill="${i % 4 === 0 ? "#e01e1e" : i % 3 === 0 ? "#1d1d1d" : "#fff"}" stroke="${i % 4 === 0 ? "#a01010" : "#b1ada0"}" class="pu" style="animation-delay:-${n(i * 0.37)}s"/>`
      if (x + y < cx + cy) back += node
      else front += node
    })
    const b = 1.7
    c.put(cx, cy - 3, back)
    c.put(cx, cy, `<ellipse cx="${n(px(cx, cy))}" cy="${n(py(cx, cy))}" rx="70" ry="38" fill="#111" opacity=".08"/>` + box(cx - 1.4, cy - 1.4, 0, 2.8, 2.8, 0.3, I) + floatG(box(cx - b / 2, cy - b / 2, 1.1, b, b, b, R) + onLeft(cx - b / 2, cy + b / 2, 1.1 + b, `<path d="M.3 .5h1.1M.3 .85h.7M.3 1.2h.9" stroke="#fff" stroke-width=".12" stroke-linecap="round" class="da2"/>`), 1))
    c.put(cx + 1, cy + 1, front)
    if (c.chance(0.5)) database(c, 9.8, 2, 0.8, 3)
    else rack(c, 9.4, 1.2, 2.6)
  },
  migrate(c) {
    c.ground(poly([pt(4.9, 0.3), pt(7.1, 0.3), pt(7.1, 9), pt(4.9, 9)], "#eceae3"))
    for (let i = 0; i < 9; i++) {
      const x = 0.7 + (i % 3) * 1.4
      const y = 1.2 + Math.floor(i / 3) * 1.9
      const h = c.num(0.5, 2.6)
      const lean = c.num(-7, 7)
      c.put(x + 0.5, y + 0.5, `<g transform="rotate(${n(lean)} ${pt(x + 0.5, y + 0.5)})">${box(x, y, 0, 1.1, 1.1, h, c.chance(0.4) ? I : G)}${onLeft(x, y + 1.1, h, `<path d="M.1 .2l.4 .3l-.2 .4" fill="none" stroke="#fff" stroke-width=".05" opacity=".6"/>`)}</g>`)
    }
    const lanes = c.int(2, 3)
    for (let i = 0; i < lanes; i++) {
      const y = 1.7 + i * 2.2
      c.put(6, y + 0.4, box(4.6, y, 0.55, 2.9, 0.75, 0.16, W) + `<g>${parcel(c, 4.7, y + 0.12, 0.71, 0.5, i % 2 ? I : R)}<animateTransform attributeName="transform" type="translate" values="0 0;${n(2.2 * C)} ${n(2.2 * S)}" dur="${n(c.num(3, 5))}s" begin="-${n(i * 1.2)}s" repeatCount="indefinite"/></g>`)
    }
    for (let i = 0; i < 6; i++) tower(c, 7.9 + (i % 2) * 1.75, 0.9 + Math.floor(i / 2) * 1.75, 1.4, 1.4, 1.2 + c.num(0, 1.1) + (i < 2 ? 1.2 : 0), i === 2 ? R : W)
    panel(c, 1.2, 8.2, 3.2, 1.9, "code", 0.2, true)
  },
  cost(c) {
    const cnt = c.int(5, 7)
    const up = c.chance(0.6)
    const hot = c.int(1, cnt - 2)
    for (let i = 0; i < cnt; i++) {
      const h = 0.8 + ((up ? i : cnt - i) / cnt) * 3.2 + c.num(0, 0.7)
      const x = 0.9 + i * (8.6 / cnt)
      const m = i === hot ? R : i % 3 === 0 ? I : W
      c.put(x + 0.5, 1.9, shadow(x, 1.4, 1.05, 1.05, h) + box(x, 1.4, 0, 1.05, 1.05, h, m) + onLeft(x, 2.45, h, `<path d="${[...Array(Math.floor(h / 0.4))].map((_, q) => `M.2 ${n(0.3 + q * 0.4)}h.65`).join("")}" stroke="${m === W ? "#cbc8bd" : "#fff"}" stroke-width=".05" opacity=".6"/>`))
    }
    for (let i = 0; i < c.int(4, 6); i++) coins(c, 1.4 + i * 1.5, 4.6 + (i % 2) * 1.3, c.int(1, 8), c.pick([W, W, R, I]))
    panel(c, 1, c.num(8.1, 8.8), 3.8, 1.9, "chart", 0.2)
    c.route([[0.5, 3.4], [10.4, 3.4], [10.4, 0.8]])
  },
  mobile(c) {
    phone(c, c.num(1.8, 2.6), 1.4, 3, 3)
    phone(c, 6.6, c.num(0.8, 1.6), 2.1, 2)
    person(c, 1, 8.6, I); person(c, 9.8, 4.6, R); person(c, 9.4, 1, W)
    c.route([[1, 0.8], [1, 8]]); c.route([[5.8, 0.6], [5.8, 7.4], [9.6, 7.4]], false)
  },
  web(c) {
    panel(c, 1, 1.4, c.num(5.2, 6), 4, c.pick(["code", "chart"] as const), 0.3, c.chance(0.4))
    panel(c, 6.6, c.num(3, 3.8), 3.6, 2.7, c.pick(["list", "design", "chart"] as const), 0.3)
    panel(c, c.num(0.7, 1.4), 5.8, 3.4, 2.1, c.pick(["code", "check"] as const), 0.25, true)
    database(c, 9.6, 1.4, 0.8, c.int(2, 4))
    person(c, 5.4, 7.2, R); if (c.chance(0.6)) person(c, 6.6, 6.8, W)
    c.route([[3.6, 2.4], [3.6, 4.6], [9.6, 4.6], [9.6, 2.4]])
  },
  cloud(c) {
    const rows = c.int(3, 4)
    for (let i = 0; i < rows; i++) for (let j = 0; j < 2; j++) rack(c, 1 + i * 1.9, 1.6 + j * 3, c.num(1.7, 3.2), c.chance(0.55) ? I : W)
    cloudShape(c, c.num(3.4, 4.6), 3.2, 5.1, 1.15)
    if (c.chance(0.6)) cloudShape(c, 9.4, 1.6, 4.1, 0.75)
    c.route([[0.6, 3.7], [9.8, 3.7], [9.8, 6]]); c.route([[0.6, 7], [7, 7]], false)
    database(c, 9.6, c.num(3.4, 4.4), 0.8, 3)
    panel(c, 1.4, 8, 3, 1.8, "code", 0.2, true)
  },
  team(c) {
    const cnt = c.int(4, 5)
    for (let i = 0; i < cnt; i++) {
      const x = 1 + (i % 3) * 2.9
      const y = 1.6 + Math.floor(i / 3) * 3.2
      person(c, x + 1, y - 0.25, i === c.int(0, cnt) ? R : c.pick([W, I]))
      c.put(x + 1, y + 0.6, shadow(x, y, 2.1, 1.1, 0.8) + box(x, y, 0.65, 2.1, 1.1, 0.12, W) + [[0.05, 1], [1.95, 1], [1.95, 0.05]].map(([a, b]) => `<path d="M${pt(x + a, y + b, 0.65)}L${pt(x + a, y + b)}" stroke="#8d897d" stroke-width="2.5"/>`).join("") + box(x + 0.6, y + 0.25, 0.77, 0.95, 0.6, 0.04, I) + box(x + 0.6, y + 0.8, 0.8, 0.95, 0.05, 0.6, c.chance(0.3) ? R : G))
    }
    panel(c, 7.6, c.num(3.6, 4.2), 3.6, 2.6, c.pick(["list", "chart", "check"] as const), 0.3)
    c.route([[0.5, 3.7], [6.8, 3.7], [6.8, 8.2], [0.8, 8.2]])
    person(c, 1.6, 9.2, R); person(c, 2.8, 9.6, W); tree(c, 10.8, 1)
  },
  versus(c) {
    const h1 = c.num(1.6, 4)
    const h2 = c.num(1.6, 4)
    tower(c, 1.2, 1.4, 2.6, 2.6, h1, c.pick([W, G])); tower(c, 6.8, 1.4, 2.6, 2.6, h2, R)
    const t = c.num(4, 8) * (h1 > h2 ? 1 : -1)
    const X = px(4.4, 7)
    const Y = py(4.4, 7)
    const pan = (x: number, f: string) => `<path d="M${x} 0l-26 46h52z" fill="none" stroke="#8d897d" stroke-width="1.5"/><path d="M${x - 32} 46h64a32 15 0 0 1-64 0z" fill="${f}"/>`
    c.put(4.4, 7, cyl(4.4, 7, 0, 0.8, 0.25, I) + `<g transform="translate(${n(X)} ${n(Y)})"><path d="M0-6V-104" stroke="#111" stroke-width="5"/><g transform="translate(0 -104)"><g><path d="M-92 0H92" stroke="#111" stroke-width="5" stroke-linecap="round"/>${pan(-86, "#fff").replace('fill="#fff"', 'fill="#fff" stroke="#b1ada0"')}${pan(86, "#e01e1e")}<animateTransform attributeName="transform" type="rotate" values="${n(-t)};${n(t)};${n(-t)}" dur="7s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/></g><circle r="7" fill="#e01e1e"/></g></g>`)
    person(c, 5.3, 2, I); docs(c, c.num(9, 9.6), 4.8, 1.3, c.int(3, 6)); c.route([[4, 4.6], [10.6, 4.6], [10.6, 1]])
  },
  data(c) {
    for (let i = 0; i < c.int(3, 4); i++) database(c, 1.8 + i * 2.1, 1.8 + (i % 2) * 1.5, c.num(0.8, 1.05), c.int(2, 5))
    panel(c, 1.2, 5.4, c.num(4.6, 5.4), 3, "chart", 0.3, c.chance(0.4)); panel(c, 7.2, 4.6, 3.2, 2.4, c.pick(["map", "list"] as const), 0.3)
    c.route([[1.8, 4.4], [9.6, 4.4], [9.6, 1]]); person(c, 5.4, 8.6, R)
  },
  library(c) {
    docs(c, c.num(1.2, 1.8), 1.4, 2.6, c.int(7, 13)); docs(c, 4.8, c.num(1.2, 1.8), 2, c.int(4, 9)); docs(c, 1.6, 6.2, 1.8, c.int(3, 7))
    panel(c, 7.2, c.num(2.6, 3.4), 3.6, 2.8, c.pick(["chart", "check", "list"] as const), 0.3)
    person(c, 5.2, 6.6, R); person(c, 6.4, 6, I); c.route([[0.7, 5.3], [6.8, 5.3], [6.8, 1]])
    if (c.chance(0.5)) coins(c, 9.2, 5.4, c.int(3, 8), R)
  },
  quality(c) {
    panel(c, 1, 1.6, 4.6, 3.8, "check", 0.3); panel(c, 6.4, 2.4, 3.8, 2.9, c.pick(["chart", "code"] as const), 0.3, true)
    conveyor(c, 1, c.num(5.6, 6.2), 6.6, c.int(4, 6))
    const x = c.num(3.4, 4.6)
    c.put(x, 8, `<g class="fl"><circle cx="${n(px(x, 6))}" cy="${n(py(x, 6, 1.4))}" r="34" fill="#fff" opacity=".6"/><circle cx="${n(px(x, 6))}" cy="${n(py(x, 6, 1.4))}" r="34" fill="none" stroke="#111" stroke-width="7"/><path d="M${n(px(x, 6) + 24)} ${n(py(x, 6, 1.4) + 24)}l30 30" stroke="#e01e1e" stroke-width="11" stroke-linecap="round"/></g>`)
    person(c, 1.6, 8.4, R)
  },
  studio(c) {
    panel(c, 1, 1.4, 4.8, 3.6, "design", 0.3); panel(c, 6.6, 1.8, 3.4, 2.7, "design", 0.3); phone(c, c.num(1.4, 2.2), 5.4, 1.9, 2)
    for (let i = 0; i < 4; i++) c.put(5 + i, 5.6, cyl(5 + i * 1.1, 5.6 + (i % 2) * 0.7, 0, 0.42, c.num(0.3, 1.5), [R, I, W, G][i]))
    person(c, 6, 8, I); c.route([[0.6, 4.4], [10.6, 4.4]])
  },
}

/* ───────────────────────── accessory: the service on sale, front corner ───────────────────────── */

const EXTRAS: Record<string, Scene> = {
  ai: (c) => chip(c, 8.2, 8.2, 2.3),
  mobile: (c) => phone(c, 8.6, 7.5, 1.7, 2),
  erp: (c) => { c.put(9.4, 9.4, gear(c, 9, 8.8, 0.05, 1.25, R) + gear(c, 10.7, 10.1, 0.05, 0.75, I, -1)); database(c, 8, 10.4, 0.6, 2) },
  cloud: (c) => { rack(c, 8.2, 8, 2.1); rack(c, 9.8, 8.4, 1.6, W) },
  code: (c) => panel(c, 7.8, 9.4, 3.4, 2.4, "code", 0.25, true),
  mvp: (c) => { for (let i = 0; i < 3; i++) c.put(8.4 + i, 9, box(7.9 + i * 1.15, 8.6, 0, 1, 1.6, 0.6 + i * 0.6, i === 2 ? R : W)) },
  team: (c) => { person(c, 8.4, 8.6, R); person(c, 9.5, 8.3, W); person(c, 8.2, 9.8, I); person(c, 9.6, 9.6, c.pick([W, R])) },
  coins: (c) => { coins(c, 8.5, 8.4, c.int(4, 8), R); coins(c, 9.9, 8.7, c.int(2, 5), W); coins(c, 8.9, 9.9, c.int(1, 3), I) },
  shield: (c) => shieldPanel(c, 8.2, 9, 2.4, 2.7),
  chart: (c) => panel(c, 7.8, 9.2, 3.4, 2.3, "chart", 0.25),
  audit: (c) => { docs(c, 8.3, 8, 1.7, c.int(3, 7)); person(c, 10.8, 9.4, I) },
  swap: (c) => { c.put(9.2, 9.2, parcel(c, 8.2, 8.2, 0, 1.1, G) + `<g class="fl">${parcel(c, 9.5, 9.1, 0.4, 1.1, R)}</g>`); c.route([[8.8, 7.6], [11.2, 7.6], [11.2, 10]]) },
}

/* ───────────────────────── subject matching ───────────────────────── */

const SUBJECTS: Array<[RegExp, string, string[]]> = [
  [/health|clinic|hl7|patient|hipaa|dtac/, "health", ["HL7 / FHIR", "PATIENT PORTAL", "ENCRYPTED EHR"]],
  [/fintech|payment|wallet|bank|fca-|difc|finra|apra|billing/, "fintech", ["LEDGER", "KYC / KYB", "AUDIT TRAIL"]],
  [/ecommerce|e-commerce|shopify|magento|retail|wholesale/, "commerce", ["STOREFRONT", "STOCK SYNC", "CHECKOUT"]],
  [/manufactur|supply-chain/, "factory", ["SHOP FLOOR", "BOM COSTING", "WORK ORDERS"]],
  [/logistic|fleet|field-service|route/, "logistics", ["DISPATCH", "PROOF OF DELIVERY", "WAREHOUSE"]],
  [/real-estate|proptech|property/, "homes", ["LISTINGS", "LEASES", "TENANT PORTAL"]],
  [/insur|soc2|soc-2|iso-?27001|gdpr|secur|complian|privacy|governance/, "vault", ["ACCESS CONTROL", "AUDIT LOG", "ENCRYPTION"]],
  [/legal|terms|ethics|contract/, "legal", ["MATTERS", "DOCUMENTS", "APPROVALS"]],
  [/energy|construction|mining/, "energy", ["FIELD OPS", "ASSET DATA", "INSPECTIONS"]],
  [/-vs-|compare|comparison|^top-/, "versus", ["OPTION A", "OPTION B", "TRADE-OFFS"]],
  [/migrat|legacy|rescue|modern|php|dotnet|monolith|excel|spreadsheet|sql-server|wordpress|react-native|manual-ops|zero-downtime/, "migrate", ["LEGACY", "PARALLEL RUN", "NEW PLATFORM"]],
  [/hire|team|staff|squad|career|about|why-|how-we|contact|demo|thank/, "team", ["STANDUP", "SPRINT BOARD", "REVIEW"]],
  [/\bai\b|(^|-)ai-|rag|chatbot|mcp|agent|openai|voice|python|ml-/, "ai", ["RETRIEVAL", "MODEL", "TOOLS"]],
  [/mobile|flutter|ios|android/, "mobile", ["iOS", "ANDROID", "OFFLINE SYNC"]],
  [/saas|mvp|tenant|startup/, "saas", ["TENANTS", "BILLING", "API"]],
  [/(^|-)erp|inventory|crm|solution/, "factory", ["INVENTORY", "FINANCE", "ORDERS"]],
  [/cost|pricing|roi|estimat|budget|price/, "cost", ["SCOPE", "MILESTONES", "FIXED PRICE"]],
  [/cloud|devops|aws|azure|node|maintenance/, "cloud", ["CI / CD", "MONITORING", "AUTOSCALE"]],
  [/analytic|data|index|report/, "data", ["PIPELINE", "WAREHOUSE", "DASHBOARD"]],
  [/design|ui-ux/, "studio", ["WIREFRAME", "PROTOTYPE", "TOKENS"]],
  [/qa|test|quiz|audit|checklist/, "quality", ["TEST SUITE", "REGRESSION", "SIGN-OFF"]],
  [/blog|case-stud|guide|rfp|scope|niche|industr/, "library", ["RESEARCH", "BRIEF", "FINDINGS"]],
]

const ADDONS: Array<[RegExp, string]> = [
  [/erp/, "erp"],
  [/mobile|flutter/, "mobile"],
  [/hire|dedicated|rescue-pod|team|squad/, "team"],
  [/audit|breakdown|checklist|guide/, "audit"],
  [/zero-downtime|migrat/, "swap"],
  [/secur|enterprise|complian|hardening|gdpr|soc2/, "shield"],
  [/agency-vs|budget/, "chart"],
  [/cost|pricing/, "coins"],
  [/(^|-)ai(-|$)|rag|mcp|agent/, "ai"],
  [/saas|mvp|startup/, "mvp"],
  [/cloud|aws|azure|devops|-hub$/, "cloud"],
  [/software|web|service|next|react|node/, "code"],
]

const COUNTRY: Record<string, [name: string, symbol: string, region: string]> = {
  us: ["UNITED STATES", "$", "us-east-1"],
  uk: ["UNITED KINGDOM", "£", "eu-west-2"],
  ae: ["UAE", "AED", "me-central-1"],
  ca: ["CANADA", "C$", "ca-central-1"],
  au: ["AUSTRALIA", "A$", "ap-southeast-2"],
}

/** what the drawing for a path shows; also used to pick a matching hero object */
export function artSubject(path: string, isCity = false) {
  const parts = path.split("/").filter(Boolean)
  const slug = parts[parts.length - 1] || "home"
  const country = parts.length > 1 ? COUNTRY[parts[0]] : undefined
  const region = parts.length === 1 && /^(us|uk|ae|ca|au|eu.*)$/.test(slug)
  const extra = ADDONS.find(([re]) => re.test(slug))?.[1]
  if (isCity || region) return { scene: "city", labels: ["DISCOVERY", "DELIVERY", "SUPPORT"], extra, country }
  const hit = SUBJECTS.find(([re]) => re.test(slug)) ?? SUBJECTS.find(([re]) => re.test(parts[0] || ""))
  if (hit) return { scene: hit[1], labels: hit[2], extra, country }
  return { scene: "web", labels: ["INTERFACE", "API", "DATABASE"], extra, country }
}

/** accessory → the scene and labels of the "system" drawing */
const SYSTEM: Record<string, [string, string[]]> = {
  ai: ["ai", ["RETRIEVAL", "MODEL", "TOOLS"]],
  mobile: ["mobile", ["iOS", "ANDROID", "OFFLINE SYNC"]],
  erp: ["factory", ["INVENTORY", "FINANCE", "ORDERS"]],
  cloud: ["cloud", ["CI / CD", "MONITORING", "BACKUPS"]],
  code: ["web", ["INTERFACE", "API", "DATABASE"]],
  mvp: ["saas", ["TENANTS", "BILLING", "API"]],
  team: ["team", ["STANDUP", "SPRINT BOARD", "REVIEW"]],
  coins: ["cost", ["SCOPE", "MILESTONES", "FIXED PRICE"]],
  shield: ["vault", ["ACCESS CONTROL", "AUDIT LOG", "ENCRYPTION"]],
  chart: ["data", ["PIPELINE", "WAREHOUSE", "DASHBOARD"]],
  audit: ["quality", ["TEST SUITE", "FINDINGS", "SIGN-OFF"]],
  swap: ["migrate", ["LEGACY", "PARALLEL RUN", "NEW PLATFORM"]],
}

/* ───────────────────────── composition ───────────────────────── */

const CSS =
  ".fl{animation:fl 5.5s ease-in-out infinite}.pu,.gr{transform-box:fill-box}.pu{transform-origin:center;animation:pu 2.8s ease-in-out infinite}.da{stroke-dasharray:7 7;animation:da 1.6s linear infinite}.da2{stroke-dasharray:.5 .2;animation:da2 2s linear infinite}.bl{animation:bl 4s ease-in-out infinite}.gr{transform-origin:bottom;animation:gr 5s ease-in-out infinite}.ty{transform-box:fill-box;transform-origin:left;animation:ty 7s ease-in-out infinite}.dw{stroke-dasharray:1;animation:dw 6s ease-in-out infinite}.sm{animation:sm 4.2s ease-out infinite}.dr{animation:dr 9s ease-in-out infinite}" +
  "@keyframes fl{50%{transform:translateY(-9px)}}@keyframes pu{50%{transform:scale(1.22)}}@keyframes da{to{stroke-dashoffset:-28}}@keyframes da2{to{stroke-dashoffset:-1.4}}@keyframes bl{50%{opacity:.25}}@keyframes gr{50%{transform:scaleY(.72)}}@keyframes ty{0%{transform:scaleX(0)}30%,90%{transform:none}}@keyframes dw{0%{stroke-dashoffset:1}45%,100%{stroke-dashoffset:0}}@keyframes sm{0%{transform:none;opacity:.8}to{transform:translate(14px,-58px);opacity:0}}@keyframes dr{50%{transform:translate(38px,22px)}}" +
  "@media (prefers-reduced-motion:reduce){*{animation:none!important}.pk{display:none}}@media (max-width:640px){.hud{display:none}}"

function label(x: number, y: number, text: string, tx: number, ty: number, right: boolean, dot: string) {
  const w = text.length * 8.7 + 44
  const x0 = right ? x - w : x
  const edge = right ? x0 : x0 + w
  return `<g class="hud"><path d="M${n(edge)} ${y}H${n(right ? edge - 22 : edge + 22)}L${n(tx)} ${n(ty)}" fill="none" stroke="#111" stroke-width="1" opacity=".35"/><circle cx="${n(tx)}" cy="${n(ty)}" r="3.5" fill="#111"/><rect x="${n(x0)}" y="${y - 17}" width="${n(w)}" height="34" rx="17" fill="#fff" stroke="#dcd9d0"/><circle cx="${n(x0 + 17)}" cy="${y}" r="4" fill="${dot}" class="pu"/><text x="${n(x0 + 30)}" y="${y + 4.7}" font-size="13" letter-spacing=".9" font-family="ui-monospace,Menlo,Consolas,monospace" fill="#111">${esc(text)}</text></g>`
}

export function renderPageArt(path: string, opts: { isCity?: boolean; title?: string; system?: boolean } = {}): string {
  const main = artSubject(path, opts.isCity)
  let s = main
  if (opts.system) {
    // draw the accessory's own scene; if that repeats the hero, fall back to a delivery scene
    const seed = hash(path)
    const alt = (main.extra && SYSTEM[main.extra]) || SYSTEM.code
    const scene = alt[0] !== main.scene ? alt[0] : ["web", "cloud", "data", "team"].filter((x) => x !== main.scene)[seed % 3]
    const labels = alt[0] === scene ? alt[1] : Object.values(SYSTEM).find((v) => v[0] === scene)?.[1] ?? alt[1]
    s = { ...main, scene, labels, extra: undefined }
  }
  const c = new Ctx(opts.system ? `${path}#system` : path, s.country?.[1] ?? "$")

  // platform: shape and markings vary with the seed
  const mark = c.int(0, 3)
  let grid = ""
  if (mark === 0) for (let i = 1; i < 12; i++) grid += `M${pt(i, 0)}L${pt(i, 12)}M${pt(0, i)}L${pt(12, i)}`
  if (mark === 1) for (let i = 1; i < 6; i++) grid += `M${pt(i * 2, 0)}L${pt(i * 2, 12)}M${pt(0, i * 2)}L${pt(12, i * 2)}`
  if (mark === 2) for (let i = 1; i < 24; i++) grid += i < 12 ? `M${pt(i, 0)}L${pt(0, i)}` : `M${pt(12, i - 12)}L${pt(i - 12, 12)}`
  if (mark === 3) for (let i = 1; i < 5; i++) grid += `M${pt(i, i)}L${pt(12 - i, i)}L${pt(12 - i, 12 - i)}L${pt(i, 12 - i)}Z`
  const edge = c.pick([W, W, I, R])
  const shape = c.int(0, 2)
  const cut = (z: number, h: number, m: Mat) => {
    const q = 2.6
    const v: Array<[number, number]> = [[q, 0], [12 - q, 0], [12, q], [12, 12 - q], [12 - q, 12], [q, 12], [0, 12 - q], [0, q]]
    const side = (i: number, j: number, f: string) => poly([pt(...v[i], z + h), pt(...v[j], z + h), pt(...v[j], z), pt(...v[i], z)], f, m[3])
    return side(6, 5, m[1]) + side(5, 4, m[1]) + side(2, 3, m[2]) + side(4, 3, m[2]) + poly(v.map((p) => pt(...p, z + h)), m[0], m[3])
  }
  const slab = (z: number, h: number, m: Mat) => (shape === 0 ? box(0, 0, z, 12, 12, h, m) : shape === 1 ? cut(z, h, m) : cyl(6, 6, z, 8, h, [m[0], m[1], m[1], m[3]]))
  const clip =
    shape === 1
      ? `<clipPath id="p"><path d="M${[[2.6, 0], [9.4, 0], [12, 2.6], [12, 9.4], [9.4, 12], [2.6, 12], [0, 9.4], [0, 2.6]].map(([x, y]) => pt(x, y)).join("L")}Z"/></clipPath>`
      : shape === 2
        ? `<clipPath id="p"><ellipse cx="480" cy="${n(py(6, 6))}" rx="${n(8 * K * 1.2247)}" ry="${n(8 * K * 0.7071)}"/></clipPath>`
        : ""
  const platform =
    `<ellipse cx="480" cy="545" rx="${shape === 0 ? 320 : 270}" ry="30" fill="#111" opacity=".06"/>` +
    slab(-0.62, 0.18, edge) +
    slab(-0.4, 0.4, W) +
    `${clip}<path d="${grid}" fill="none" stroke="#e6e3da"${clip ? ' clip-path="url(#p)"' : ""}/>`

  SCENES[s.scene](c)
  const extra = s.extra && s.extra !== s.scene ? s.extra : c.pick(["code", "chart", "team", "cloud"])
  EXTRAS[extra](c)

  // annotations
  const flip = c.chance(0.5)
  const own = [...s.labels]
  const l1 = own.splice(c.int(0, own.length - 1), 1)[0]
  const l2 = own.splice(c.int(0, own.length - 1), 1)[0]
  const left = flip !== c.mirror
  const tag = (atLeft: boolean, y: number, text: string, x0: number, y0: number, z0: number, dot: string) =>
    label(atLeft ? 40 : 920, y, text, c.mirror ? 960 - px(x0, y0) : px(x0, y0), py(x0, y0, z0), !atLeft, dot)
  const hud =
    (flip ? tag(left, c.int(120, 170), l1, 2.5, 5.5, 1, "#e01e1e") : tag(left, c.int(120, 170), l1, 8, 2.5, 1, "#e01e1e")) +
    (flip ? tag(!left, c.int(455, 500), l2, 10.2, 6.4, 0, "#111") : tag(!left, c.int(455, 500), l2, 3.4, 9.8, 0, "#111")) +
    (s.country ? (flip ? tag(!left, c.int(60, 92), s.country[0], 8.6, 1.6, 0.4, "#a9a8a2") : tag(!left, c.int(60, 92), s.country[0], 1.8, 4.4, 0.4, "#a9a8a2")) : "")
  const art = platform + c.paint()

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600" fill="none" stroke-linejoin="round"><title>${esc(opts.title || "SantoGe illustration")}</title><style>${CSS}</style>${c.mirror ? `<g transform="translate(960 0) scale(-1 1)">${art}</g>` : art}${hud}</svg>`
}
