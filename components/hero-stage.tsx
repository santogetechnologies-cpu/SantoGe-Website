"use client"

import { useEffect, useRef } from "react"
import { drawFront, drawLeft, drawRight, type ScreenDraw } from "./home-screens"

/**
 * Hero visual for inner pages: three floating glass windows with live charts
 * (no data, only shapes), tilted in 3D towards the pointer, lit by a moving
 * specular highlight and a soft red glow. Charts react to hover.
 */

const SETS: Array<[ScreenDraw, ScreenDraw, ScreenDraw]> = [
  [drawFront, drawLeft, drawRight],
  [drawFront, drawRight, drawLeft],
]

function hashOf(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function HeroStage({ seed = "" }: { seed?: string }) {
  const root = useRef<HTMLDivElement>(null)
  const set = SETS[hashOf(seed) % SETS.length]

  useEffect(() => {
    const el = root.current
    if (!el) return
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const tilt = el.querySelector<HTMLElement>(".hs-tilt")!
    const sheen = el.querySelector<HTMLElement>(".hs-sheen")!
    const glow = el.querySelector<HTMLElement>(".hs-glow")!
    const canvases = Array.from(el.querySelectorAll<HTMLCanvasElement>("canvas"))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const items = canvases.map((c, i) => {
      const r = c.getBoundingClientRect()
      const base = i === 0 ? 900 : 560
      c.width = Math.round(base * (dpr > 1.5 ? 1.25 : 1))
      c.height = Math.round((c.width * r.height) / Math.max(1, r.width))
      return { c, ctx: c.getContext("2d")!, draw: set[i], hu: 0.5, hv: 0.5, ha: 0, hot: false, delay: i * 0.25 }
    })

    // pointer state
    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    let over = false
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width) * 2 - 1
      ty = ((e.clientY - r.top) / r.height) * 2 - 1
      over = true
      items.forEach((it) => {
        const cr = it.c.getBoundingClientRect()
        const u = (e.clientX - cr.left) / cr.width
        const v = (e.clientY - cr.top) / cr.height
        it.hot = u >= 0 && u <= 1 && v >= 0 && v <= 1
        if (it.hot) {
          it.hu = u
          it.hv = v
        }
      })
      // only the top-most window under the pointer reacts
      const hotIdx = [2, 1, 0].find((i) => items[i]?.hot)
      items.forEach((it, i) => (it.hot = i === hotIdx))
    }
    const onLeave = () => {
      over = false
      items.forEach((it) => (it.hot = false))
    }
    if (FINE && !RM) {
      el.addEventListener("pointermove", onMove)
      el.addEventListener("pointerleave", onLeave)
    }

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "80px" })
    io.observe(el)

    const start = performance.now()
    let last = start
    let frameNo = 0
    let raf = 0

    const render = (now: number) => {
      raf = requestAnimationFrame(render)
      if (!visible || document.hidden) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = (now - start) / 1000

      // tilt: follow the pointer, otherwise drift gently
      const idleX = over ? 0 : Math.sin(t * 0.45) * 0.35
      const idleY = over ? 0 : Math.cos(t * 0.38) * 0.25
      const k = 1 - Math.exp(-dt * 6)
      px += (tx * (over ? 1 : 0) + idleX - px) * k
      py += (ty * (over ? 1 : 0) + idleY - py) * k
      tilt.style.transform = `rotateX(${(10 - py * 7).toFixed(2)}deg) rotateY(${(-14 + px * 10).toFixed(2)}deg)`
      // specular light travels opposite the tilt; glow follows the pointer
      sheen.style.setProperty("--sx", `${(50 + px * 38).toFixed(1)}%`)
      sheen.style.setProperty("--sy", `${(30 + py * 30).toFixed(1)}%`)
      glow.style.transform = `translate3d(${(px * 26).toFixed(1)}px, ${(py * 18).toFixed(1)}px, 0)`

      frameNo++
      if (frameNo % 2) return // charts at ~30 fps
      const hk = 1 - Math.exp(-dt * 2 * 9)
      items.forEach((it) => {
        it.ha += ((it.hot ? 1 : 0) - it.ha) * hk
        const p = Math.min(1, Math.max(0, (t - 0.15 - it.delay) / 1.6))
        it.draw(it.ctx, it.c.width, it.c.height, t, p, it.hu, it.hv, it.ha)
      })
    }

    if (RM) {
      items.forEach((it) => it.draw(it.ctx, it.c.width, it.c.height, 0, 1, 0.5, 0.5, 0))
      tilt.style.transform = "rotateX(8deg) rotateY(-12deg)"
    } else {
      raf = requestAnimationFrame(render)
    }

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
    }
  }, [set])

  return (
    <div ref={root} className="hs" aria-hidden="true">
      <div className="hs-glow" />
      <div className="hs-floor" />
      <div className="hs-tilt">
        <div className="hs-win hs-main">
          <div className="hs-bar">
            <i />
            <i />
            <i />
            <b />
            <em />
          </div>
          <canvas />
        </div>
        <div className="hs-win hs-a">
          <canvas />
        </div>
        <div className="hs-win hs-b">
          <canvas />
        </div>
        <div className="hs-sheen" />
      </div>
    </div>
  )
}
