"use client"

import type React from "react"
import { Fragment, useEffect, useRef } from "react"

/**
 * Full-bleed, scroll-driven "cinematic" chapter: a pinned viewport where the
 * headline lights up word by word, a giant backdrop word drifts, and the
 * supporting copy settles in. Pure CSS driven by one --p var
 * (0 → 1 scroll progress), so React never re-renders while scrolling.
 */
export default function CinematicBand({
  kicker,
  headline,
  sub,
  backdrop,
  tone = "light",
  stats,
}: {
  kicker: string
  headline: string
  sub?: React.ReactNode
  /** giant faint word behind the headline */
  backdrop?: string
  tone?: "light" | "dark"
  stats?: Array<{ value: string; label: string }>
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1")
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const span = Math.max(1, r.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -r.top / span))
      el.style.setProperty("--p", p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const words = headline.split(/\s+/)

  return (
    <section
      ref={ref}
      className={`sg-cine sg-cine--${tone}`}
      aria-label={headline}
      style={{ "--n": words.length } as React.CSSProperties}
    >
      <div className="sg-cine-stage">
        {backdrop && (
          <div className="sg-cine-backdrop" aria-hidden="true">
            {backdrop}
          </div>
        )}
        <div className="sg-cine-copy">
          <span className="sg-cine-kicker">{kicker}</span>
          <h2 className="sg-cine-title">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="sg-cine-word" style={{ "--i": i } as React.CSSProperties}>
                  {w}
                </span>{" "}
              </Fragment>
            ))}
          </h2>
          {sub && <p className="sg-cine-sub">{sub}</p>}
          {stats && stats.length > 0 && (
            <dl className="sg-cine-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="sg-cine-progress" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  )
}
