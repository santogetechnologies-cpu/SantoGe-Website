/**
 * Live "screens" for the homepage interface windows: line, bar, donut, ring and
 * equaliser charts drawn on a 2D canvas each frame. No numbers or text, only
 * shapes in the brand palette. `p` is the build-in progress (0 → 1) and
 * `hu`/`hv` the pointer position on the screen (0..1, top-left origin), with
 * `ha` the eased hover amount (0 = not hovered).
 */

export type ScreenDraw = (ctx: CanvasRenderingContext2D, W: number, H: number, t: number, p: number, hu: number, hv: number, ha: number) => void

const RED = "#E01E1E"
const INK = "#111111"
const GREY = "#D6D4CC"
const LINE = "#ECEAE4"
const SOFT = "#F6F5F1"
const MUTE = "#B9B7AF"

const clamp01 = (x: number) => Math.max(0, Math.min(1, x))
const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3)
const ramp = (x: number, a: number, b: number) => clamp01((x - a) / (b - a))

/** smooth, deterministic "live" signal */
function sig(x: number, t: number, seed = 0) {
  return (
    0.52 +
    0.2 * Math.sin(x * 2.3 + t * 0.55 + seed) +
    0.09 * Math.sin(x * 5.1 - t * 0.9 + seed * 2.1) +
    0.025 * Math.sin(x * 11.7 + t * 1.6 + seed * 3.3)
  )
}

function rrect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.lineTo(x + w - rr, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr)
  ctx.lineTo(x + w, y + h - rr)
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  ctx.lineTo(x + rr, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr)
  ctx.lineTo(x, y + rr)
  ctx.quadraticCurveTo(x, y, x + rr, y)
  ctx.closePath()
}

function card(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  rrect(ctx, x, y, w, h, r)
  ctx.fillStyle = "#FFFFFF"
  ctx.fill()
  ctx.lineWidth = 1.5
  ctx.strokeStyle = LINE
  ctx.stroke()
}

/** skeleton label: a short rounded bar standing in for text */
function skel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color = LINE) {
  rrect(ctx, x, y, w, h, h / 2)
  ctx.fillStyle = color
  ctx.fill()
}

function background(ctx: CanvasRenderingContext2D, W: number, H: number) {
  ctx.clearRect(0, 0, W, H)
  rrect(ctx, 0, 0, W, H, 18)
  ctx.fillStyle = SOFT
  ctx.fill()
}

function linePath(ctx: CanvasRenderingContext2D, pts: Array<[number, number]>) {
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2
    const my = (pts[i][1] + pts[i + 1][1]) / 2
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my)
  }
  const l = pts[pts.length - 1]
  ctx.lineTo(l[0], l[1])
}

/* ───────────── front window: line chart, columns, donut ───────────── */
export const drawFront: ScreenDraw = (ctx, W, H, t, p, hu, hv, ha) => {
  background(ctx, W, H)
  const pad = 22
  const gap = 18

  // ── main line chart card
  const lx = pad
  const ly = pad
  const lw = W * 0.6
  const lh = H - pad * 2
  card(ctx, lx, ly, lw, lh, 16)
  skel(ctx, lx + 24, ly + 24, 120, 12, INK)
  skel(ctx, lx + 24, ly + 46, 72, 9)
  // legend dots
  ;[RED, INK].forEach((c, i) => {
    ctx.beginPath()
    ctx.arc(lx + lw - 120 + i * 58, ly + 30, 6, 0, Math.PI * 2)
    ctx.fillStyle = c
    ctx.fill()
    skel(ctx, lx + lw - 108 + i * 58, ly + 25, 28, 9)
  })

  const cx0 = lx + 24
  const cx1 = lx + lw - 24
  const cy0 = ly + 86
  const cy1 = ly + lh - 28
  // grid
  ctx.strokeStyle = LINE
  ctx.lineWidth = 1.5
  for (let g = 0; g <= 4; g++) {
    const y = cy0 + ((cy1 - cy0) * g) / 4
    ctx.beginPath()
    ctx.moveTo(cx0, y)
    ctx.lineTo(cx1, y)
    ctx.stroke()
  }

  const N = 28
  const draw = ease(ramp(p, 0.15, 0.95))
  const reveal = cx0 + (cx1 - cx0) * draw
  const series = (seed: number, amp: number) => {
    const pts: Array<[number, number]> = []
    for (let i = 0; i < N; i++) {
      const x = cx0 + ((cx1 - cx0) * i) / (N - 1)
      const v = 0.5 + (sig(i * 0.32, t, seed) - 0.5) * amp + (i / N) * 0.18 * (seed === 0 ? 1 : 0.4)
      pts.push([x, cy1 - (cy1 - cy0) * clamp01(v) * 0.92])
    }
    return pts
  }
  const red = series(0, 1.2)
  const ink = series(1.7, 0.9)

  ctx.save()
  ctx.beginPath()
  ctx.rect(cx0 - 4, cy0 - 20, reveal - cx0 + 8, cy1 - cy0 + 40)
  ctx.clip()
  // flat translucent area under the red series
  linePath(ctx, red)
  ctx.lineTo(cx1, cy1)
  ctx.lineTo(cx0, cy1)
  ctx.closePath()
  ctx.fillStyle = "rgba(224,30,30,0.07)"
  ctx.fill()
  // ink series, dashed
  ctx.setLineDash([10, 9])
  ctx.lineWidth = 3
  ctx.strokeStyle = INK
  linePath(ctx, ink)
  ctx.stroke()
  ctx.setLineDash([])
  // red series
  ctx.lineWidth = 5
  ctx.lineJoin = "round"
  ctx.lineCap = "round"
  ctx.strokeStyle = RED
  linePath(ctx, red)
  ctx.stroke()
  ctx.restore()

  // live head on the red line
  if (draw > 0.98) {
    const head = red[N - 1]
    const pulse = (t * 0.9) % 1
    ctx.beginPath()
    ctx.arc(head[0], head[1], 8 + pulse * 22, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(224,30,30,${0.25 * (1 - pulse)})`
    ctx.fill()
    ctx.beginPath()
    ctx.arc(head[0], head[1], 8, 0, Math.PI * 2)
    ctx.fillStyle = RED
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = "#fff"
    ctx.stroke()
  }

  // hover crosshair
  const hx = hu * W
  const hy = hv * H
  if (ha > 0.01 && hx > cx0 && hx < cx1 && hy > ly && hy < ly + lh) {
    const f = (hx - cx0) / (cx1 - cx0)
    const k = f * (N - 1)
    const i0 = Math.floor(k)
    const i1 = Math.min(N - 1, i0 + 1)
    const yy = red[i0][1] + (red[i1][1] - red[i0][1]) * (k - i0)
    ctx.globalAlpha = ha
    ctx.strokeStyle = INK
    ctx.lineWidth = 2
    ctx.setLineDash([6, 6])
    ctx.beginPath()
    ctx.moveTo(hx, cy0 - 6)
    ctx.lineTo(hx, cy1)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.beginPath()
    ctx.arc(hx, yy, 11, 0, Math.PI * 2)
    ctx.fillStyle = "#fff"
    ctx.fill()
    ctx.lineWidth = 5
    ctx.strokeStyle = RED
    ctx.stroke()
    // tooltip: shapes only
    const tw = 116
    const tx = Math.min(cx1 - tw, hx + 18)
    const ty = Math.max(cy0, yy - 64)
    rrect(ctx, tx, ty, tw, 48, 12)
    ctx.fillStyle = INK
    ctx.fill()
    skel(ctx, tx + 16, ty + 14, 60, 9, "#FFFFFF")
    skel(ctx, tx + 16, ty + 29, 84, 7, "rgba(255,255,255,0.35)")
    ctx.globalAlpha = 1
  }

  // ── column chart card
  const bx = lx + lw + gap
  const bw = W - bx - pad
  const bh = (H - pad * 2 - gap) * 0.54
  const by = pad
  card(ctx, bx, by, bw, bh, 16)
  skel(ctx, bx + 20, by + 22, 80, 11, INK)
  const cols = 9
  const base = by + bh - 22
  const top = by + 52
  const slot = (bw - 40) / cols
  for (let i = 0; i < cols; i++) {
    const x = bx + 20 + i * slot + slot * 0.18
    const w = slot * 0.64
    const grow = ease(ramp(p, 0.2 + i * 0.05, 0.6 + i * 0.05))
    const v = clamp01(sig(i * 0.7, t * 0.8, 4.2))
    const hovered = ha > 0.01 && hu * W > bx + 20 + i * slot && hu * W < bx + 20 + (i + 1) * slot && hv * H > by && hv * H < by + bh
    const h = (base - top) * (0.22 + v * 0.78) * grow * (hovered ? 1.06 : 1)
    rrect(ctx, x, base - h, w, h, Math.min(8, w / 2))
    ctx.fillStyle = hovered ? RED : i === cols - 2 ? RED : i % 3 === 0 ? GREY : INK
    if (hovered) ctx.globalAlpha = 1
    ctx.fill()
  }

  // ── donut card
  const dy = by + bh + gap
  const dh = H - dy - pad
  card(ctx, bx, dy, bw, dh, 16)
  const r = Math.min(dh * 0.34, bw * 0.2)
  const dcx = bx + 24 + r
  const dcy = dy + dh / 2
  const sweep = ease(ramp(p, 0.3, 1))
  const segs = [0.46 + 0.05 * Math.sin(t * 0.7), 0.3, 0.24 - 0.05 * Math.sin(t * 0.7)]
  const cols3 = [RED, INK, GREY]
  let a = -Math.PI / 2 + t * 0.15
  const overDonut = ha > 0.01 && Math.hypot(hu * W - dcx, hv * H - dcy) < r * 1.4
  segs.forEach((s, i) => {
    const span = s * Math.PI * 2 * sweep
    ctx.beginPath()
    ctx.arc(dcx, dcy, r, a + 0.05, a + span - 0.05)
    ctx.lineWidth = r * (overDonut && i === 0 ? 0.5 : 0.36)
    ctx.lineCap = "round"
    ctx.strokeStyle = cols3[i]
    ctx.stroke()
    a += span
  })
  for (let i = 0; i < 3; i++) {
    const sx = dcx + r + 36
    const sy = dcy - 24 + i * 24
    ctx.beginPath()
    ctx.arc(sx, sy, 5, 0, Math.PI * 2)
    ctx.fillStyle = cols3[i]
    ctx.fill()
    skel(ctx, sx + 14, sy - 4, (bw - (sx - bx) - 40) * (0.9 - i * 0.18), 8)
  }
}

/* ───────────── left window: progress rings + bar list ───────────── */
export const drawLeft: ScreenDraw = (ctx, W, H, t, p, hu, hv, ha) => {
  background(ctx, W, H)
  const pad = 18
  card(ctx, pad, pad, W - pad * 2, H - pad * 2, 14)
  const cx = pad + H * 0.42
  const cy = H / 2
  const rings = [
    { r: H * 0.3, c: RED, v: 0.78 + 0.08 * Math.sin(t * 0.6) },
    { r: H * 0.22, c: INK, v: 0.6 + 0.1 * Math.sin(t * 0.5 + 1) },
    { r: H * 0.14, c: MUTE, v: 0.45 + 0.1 * Math.sin(t * 0.7 + 2) },
  ]
  const over = ha > 0.01 && Math.hypot(hu * W - cx, hv * H - cy) < H * 0.36
  rings.forEach((ring, i) => {
    const grow = ease(ramp(p, 0.2 + i * 0.1, 0.8 + i * 0.1))
    ctx.lineCap = "round"
    ctx.lineWidth = H * 0.055
    ctx.strokeStyle = LINE
    ctx.beginPath()
    ctx.arc(cx, cy, ring.r, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = ring.c
    ctx.lineWidth = H * (over && i === 0 ? 0.075 : 0.055)
    ctx.beginPath()
    const s = -Math.PI / 2
    ctx.arc(cx, cy, ring.r, s, s + Math.PI * 2 * ring.v * grow)
    ctx.stroke()
  })

  // bar list
  const x0 = cx + H * 0.42
  const x1 = W - pad - 22
  const rows = 5
  const rh = (H - pad * 2 - 40) / rows
  for (let i = 0; i < rows; i++) {
    const y = pad + 26 + i * rh
    const hovered = ha > 0.01 && hu * W > x0 - 10 && hv * H > y - 4 && hv * H < y + rh - 4
    skel(ctx, x0, y, 56, 8, hovered ? INK : GREY)
    const full = x1 - x0
    skel(ctx, x0, y + 16, full, 10, LINE)
    const v = clamp01(sig(i * 0.9, t * 0.6, 2.4)) * 0.85 + 0.12
    const grow = ease(ramp(p, 0.25 + i * 0.08, 0.75 + i * 0.08))
    skel(ctx, x0, y + 16, Math.max(10, full * v * grow), 10, hovered || i === 0 ? RED : INK)
  }
}

/* ───────────── right window: equaliser + sparkline ───────────── */
export const drawRight: ScreenDraw = (ctx, W, H, t, p, hu, hv, ha) => {
  background(ctx, W, H)
  const pad = 18
  card(ctx, pad, pad, W - pad * 2, H - pad * 2, 14)
  skel(ctx, pad + 20, pad + 18, 90, 10, INK)
  skel(ctx, pad + 120, pad + 19, 46, 8)

  const x0 = pad + 20
  const x1 = W - pad - 20
  const base = H * 0.62
  const top = pad + 44
  const N = 30
  const slot = (x1 - x0) / N
  const sweepPos = (t * 0.25) % 1
  for (let i = 0; i < N; i++) {
    const f = i / (N - 1)
    const grow = ease(ramp(p, 0.15 + f * 0.4, 0.55 + f * 0.4))
    const v = clamp01(sig(i * 0.45, t * 1.4, 1.1))
    const x = x0 + i * slot + slot * 0.2
    const w = slot * 0.6
    const near = Math.abs(f - sweepPos) < 0.06
    const hovered = ha > 0.01 && Math.abs(hu * W - (x + w / 2)) < slot * 1.2 && hv * H > top - 10 && hv * H < H - pad
    const h = (base - top) * (0.15 + v * 0.85) * grow * (hovered ? 1.08 : 1)
    rrect(ctx, x, base - h, w, h, w / 2)
    ctx.fillStyle = hovered || near ? RED : INK
    ctx.fill()
  }

  // sparkline
  const sy0 = base + 22
  const sy1 = H - pad - 18
  const pts: Array<[number, number]> = []
  const draw = ease(ramp(p, 0.4, 1))
  for (let i = 0; i < 24; i++) {
    const x = x0 + ((x1 - x0) * i) / 23
    pts.push([x, sy1 - (sy1 - sy0) * clamp01(sig(i * 0.4, t * 0.7, 5.5))])
  }
  ctx.save()
  ctx.beginPath()
  ctx.rect(x0 - 4, sy0 - 10, (x1 - x0) * draw + 8, sy1 - sy0 + 20)
  ctx.clip()
  ctx.strokeStyle = RED
  ctx.lineWidth = 3.5
  ctx.lineCap = "round"
  linePath(ctx, pts)
  ctx.stroke()
  ctx.restore()
}
