import React from "react"
import type { SceneKind } from "@/lib/page-theme"

/**
 * Animated SVG scene library.
 * Pure SVG (no hooks) so it renders on the server, inside client pages, and is
 * also rendered to static files in /public/images by scripts/generate-scene-svgs.
 * Colours/animation come from classes in app/scenes.css (themed via CSS vars).
 */

export interface SceneProps {
  /** unique-ish id prefix for gradients when several scenes share a page */
  uid?: string
  /** small currency/symbol shown on cost scenes */
  symbol?: string
  /** short label (e.g. country code) */
  tag?: string
  title?: string
  className?: string
  style?: React.CSSProperties
}

const VB = "0 0 560 420"

function Frame({
  id,
  title,
  className = "",
  style,
  children,
}: {
  id: string
  title?: string
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  return (
    <svg
      viewBox={VB}
      width={560}
      height={420}
      className={`sc block w-full h-auto select-none ${className}`}
      style={{ aspectRatio: "560 / 420", ...style }}
      role="img"
      aria-label={title || "Animated illustration"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}-ab`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="st-a" />
          <stop offset="1" className="st-b" />
        </linearGradient>
        <linearGradient id={`${id}-bc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="st-b" />
          <stop offset="1" className="st-c" />
        </linearGradient>
        <linearGradient id={`${id}-ad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="st-a" />
          <stop offset="1" className="st-d" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="st-w" stopOpacity="1" />
          <stop offset="1" className="st-s" stopOpacity="1" />
        </linearGradient>
        <radialGradient id={`${id}-blobA`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" className="st-a" stopOpacity="0.32" />
          <stop offset="1" className="st-a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-blobB`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" className="st-b" stopOpacity="0.3" />
          <stop offset="1" className="st-b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-blobC`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" className="st-c" stopOpacity="0.34" />
          <stop offset="1" className="st-c" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-shadow`} filterUnits="userSpaceOnUse" x="-60" y="-60" width="680" height="560">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#1b1030" floodOpacity="0.16" />
        </filter>
      </defs>
      {/* ambient colour blobs */}
      <circle cx="150" cy="140" r="170" fill={`url(#${id}-blobA)`} className="an-float2" />
      <circle cx="430" cy="290" r="180" fill={`url(#${id}-blobB)`} className="an-float" />
      <circle cx="470" cy="80" r="110" fill={`url(#${id}-blobC)`} className="an-pulse" />
      {children}
      <Sparkles />
    </svg>
  )
}

function Sparkles() {
  const pts = [
    [42, 60, 3, "f-a", "d1"],
    [512, 46, 2.5, "f-b", "d3"],
    [520, 372, 3, "f-c", "d2"],
    [36, 352, 2.5, "f-b", "d5"],
    [292, 28, 2, "f-c", "d4"],
    [280, 398, 2, "f-a", "d6"],
  ] as const
  return (
    <g>
      {pts.map(([x, y, r, f, d]) => (
        <g key={`${x}-${y}`} className={`an-twinkle ${d}`}>
          <circle cx={x} cy={y} r={r} className={f} />
          <path d={`M ${x - r * 3} ${y} H ${x + r * 3} M ${x} ${y - r * 3} V ${y + r * 3}`} className={`s-${f.slice(2)}`} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </g>
      ))}
    </g>
  )
}

function Ground({ cx = 280, cy = 380, rx = 210 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={16} className="f-d" opacity="0.08" />
}

/* ───────────────────────────── 1. MIGRATION ───────────────────────────── */
export function MigrationScene({ uid = "mig", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const flow = "M 150 230 C 230 120, 320 330, 410 210"
  return (
    <Frame id={id} title={title || "Legacy system migrating to a modern stack"} className={className} style={style}>
      <Ground />
      {/* legacy blocks */}
      <g className="an-bob">
        <rect x="58" y="250" width="96" height="70" rx="12" className="f-g" transform="rotate(-8 106 285)" />
        <path d="M 80 262 l 14 20 l -8 12 l 12 16" className="s-g f-n" strokeWidth="2.5" transform="rotate(-8 106 285)" />
      </g>
      <g className="an-bob d3">
        <rect x="70" y="176" width="104" height="72" rx="12" fill="#efeef3" stroke="#d6d3df" strokeWidth="2" transform="rotate(6 122 212)" />
        <text x="88" y="218" className="t-mono" fontSize="17" fontWeight="700" fill="#9a97a6" transform="rotate(6 122 212)">
          {"<?php"}
        </text>
      </g>
      <g className="an-bob d5">
        <rect x="88" y="110" width="80" height="58" rx="11" fill="#f4f3f7" stroke="#d6d3df" strokeWidth="2" transform="rotate(-5 128 139)" />
        <circle cx="110" cy="138" r="6" fill="#c9c6d3" />
        <rect x="122" y="133" width="30" height="9" rx="4.5" fill="#d9d6e3" />
      </g>
      <text x="74" y="352" className="t-mono" fontSize="11" fontWeight="700" fill="#9a97a6" letterSpacing="2">
        LEGACY
      </text>

      {/* flowing bridge */}
      <path d={flow} className="s-a f-n an-dash" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d={flow} className="s-b f-n" strokeWidth="14" strokeLinecap="round" opacity="0.08" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="-9" y="-9" width="18" height="18" rx="5" fill={`url(#${id}-ab)`}>
          <animateMotion dur="3.6s" begin={`${-i * 1.2}s`} repeatCount="indefinite" path={flow} rotate="auto" />
        </rect>
      ))}

      {/* gear */}
      <g transform="translate(282 118)">
        <g className="an-spin-fast">
          <circle r="26" className="f-n s-c" strokeWidth="10" strokeDasharray="9 7" />
          <circle r="15" className="f-c" />
          <circle r="6" className="f-w" />
        </g>
      </g>

      {/* modern stack */}
      <g className="an-float" filter={`url(#${id}-shadow)`}>
        <g transform="translate(372 108)">
          <rect x="0" y="150" width="150" height="56" rx="16" className="f-d" />
          <text x="20" y="184" className="t-mono f-w" fontSize="12" fontWeight="700" letterSpacing="1.5">DATA</text>
          <circle cx="126" cy="178" r="5" className="f-c an-pulse" />
          <rect x="0" y="84" width="150" height="58" rx="16" fill={`url(#${id}-bc)`} />
          <text x="20" y="119" className="t-mono f-w" fontSize="12" fontWeight="700" letterSpacing="1.5">API</text>
          <circle cx="126" cy="113" r="5" className="f-w an-pulse d2" />
          <rect x="0" y="16" width="150" height="60" rx="16" fill={`url(#${id}-ab)`} />
          <rect x="18" y="34" width="64" height="8" rx="4" className="f-w" opacity="0.9" />
          <rect x="18" y="50" width="40" height="8" rx="4" className="f-w" opacity="0.6" />
          <circle cx="126" cy="46" r="5" className="f-w an-pulse d4" />
        </g>
      </g>
      <circle cx="447" cy="128" r="24" className="f-n s-a an-ping" strokeWidth="2" />
      <text x="400" y="352" className="t-mono f-a" fontSize="11" fontWeight="700" letterSpacing="2">
        MODERN
      </text>
    </Frame>
  )
}

/* ───────────────────────────── 2. COST ───────────────────────────── */
export function CostScene({ uid = "cost", symbol = "$", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const bars = [62, 98, 80, 130, 112, 158]
  return (
    <Frame id={id} title={title || "Animated cost and savings dashboard"} className={className} style={style}>
      <Ground />
      <g filter={`url(#${id}-shadow)`}>
        <rect x="46" y="70" width="300" height="270" rx="26" fill={`url(#${id}-glass)`} />
      </g>
      <rect x="70" y="94" width="90" height="10" rx="5" className="f-d" opacity="0.8" />
      <rect x="70" y="112" width="56" height="8" rx="4" className="f-g" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={76 + i * 42}
          y={312 - h}
          width="26"
          height={h}
          rx="8"
          fill={i === bars.length - 1 ? `url(#${id}-ab)` : `url(#${id}-bc)`}
          opacity={i === bars.length - 1 ? 1 : 0.55 + i * 0.07}
          className={`an-grow w${i % 5 + 1}`}
        />
      ))}
      <path d="M 89 260 L 131 226 L 173 240 L 215 190 L 257 204 L 299 150" className="f-n s-d an-draw" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="299" cy="150" r="6" className="f-d an-pulse" />

      {/* savings gauge */}
      <g transform="translate(430 150)" filter={`url(#${id}-shadow)`}>
        <circle r="64" className="f-w" />
        <circle r="48" className="f-n s-g" strokeWidth="12" />
        <circle r="48" className="f-n s-a an-draw" strokeWidth="12" strokeLinecap="round" transform="rotate(-90)" style={{ "--len": 302 } as React.CSSProperties} />
        <text y="6" textAnchor="middle" className="t-sans f-d" fontSize="24" fontWeight="800">
          65%
        </text>
        <text y="24" textAnchor="middle" className="t-mono" fontSize="8.5" fill="#7a7788" letterSpacing="1.5">
          SAVED
        </text>
      </g>

      {/* coin stack */}
      <g transform="translate(402 268)">
        <g className="an-bob">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(0 ${-i * 13})`}>
            <ellipse cx="44" cy="62" rx="44" ry="14" className="f-c" />
            <rect x="0" y="48" width="88" height="14" className="f-c" />
            <ellipse cx="44" cy="48" rx="44" ry="14" fill={`url(#${id}-bc)`} />
          </g>
        ))}
        <text x="44" y="15" textAnchor="middle" className="t-sans f-w" fontSize="20" fontWeight="800">
          {symbol}
        </text>
      </g>
      </g>
      <g className="an-pop">
        <rect x="236" y="52" width="92" height="34" rx="17" className="f-d" />
        <text x="282" y="74" textAnchor="middle" className="t-mono f-w" fontSize="12" fontWeight="700">
          −65% ↓
        </text>
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 3. COMPLIANCE ───────────────────────────── */
export function ComplianceScene({ uid = "comp", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const shield = "M 330 70 L 420 104 V 196 C 420 262 380 304 330 326 C 280 304 240 262 240 196 V 104 Z"
  return (
    <Frame id={id} title={title || "Animated security and compliance shield"} className={className} style={style}>
      <Ground cx={320} />
      {/* orbit */}
      <g transform="translate(330 198)">
        <circle r="150" className="f-n s-a an-dash-slow" strokeWidth="1.5" opacity="0.5" />
        <g className="an-spin">
          <circle r="150" className="f-n" />
          <g transform="translate(150 0)">
            <circle r="18" className="f-c" />
            <rect x="-6" y="-3" width="12" height="9" rx="2" className="f-w" />
            <path d="M -4 -3 v -3 a 4 4 0 0 1 8 0 v 3" className="f-n s-w" strokeWidth="2" />
          </g>
          <g transform="translate(-106 106)">
            <circle r="15" className="f-b" />
            <path d="M -5 0 l 3 4 l 7 -8" className="f-n s-w" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g transform="translate(-60 -137)">
            <circle r="13" className="f-a" />
            <circle r="4" className="f-w" />
          </g>
        </g>
      </g>
      {/* shield */}
      <g className="an-float" filter={`url(#${id}-shadow)`}>
        <path d={shield} fill={`url(#${id}-ab)`} />
        <path d="M 330 92 L 402 120 V 196 C 402 248 372 282 330 302 Z" className="f-w" opacity="0.14" />
        <clipPath id={`${id}-clip`}>
          <path d={shield} />
        </clipPath>
        <g clipPath={`url(#${id}-clip)`}>
          <rect x="230" y="70" width="200" height="10" className="f-w an-scan" opacity="0.55" />
        </g>
        <path d="M 290 196 L 318 226 L 372 166" className="f-n s-w an-draw" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" style={{ "--len": 160 } as React.CSSProperties} />
      </g>
      {/* checklist */}
      <g filter={`url(#${id}-shadow)`} className="an-float2">
        <rect x="34" y="118" width="170" height="168" rx="22" className="f-w" />
        <text x="54" y="148" className="t-mono f-d" fontSize="10" fontWeight="700" letterSpacing="1.6">
          AUDIT
        </text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(54 ${166 + i * 28})`}>
            <rect width="18" height="18" rx="6" className="f-s s-a" strokeWidth="1.5" />
            <path d="M 4 9 l 4 4 l 7 -8" className={`f-n s-a an-pop w${i + 1}`} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="28" y="5" width={i % 2 ? 70 : 96} height="8" rx="4" className="f-g" />
          </g>
        ))}
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 4. CITY ───────────────────────────── */
export function CityScene({ uid = "city", tag = "HQ", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const buildings = [
    [44, 150, 54],
    [104, 96, 46],
    [156, 182, 60],
    [222, 124, 44],
    [272, 210, 50],
    [328, 140, 56],
  ] as const
  const arc = "M 300 150 C 360 40, 470 40, 500 128"
  return (
    <Frame id={id} title={title || "Animated city skyline connected to delivery hub"} className={className} style={style}>
      <circle cx="140" cy="96" r="34" className="f-c an-pulse" opacity="0.9" />
      {/* clouds */}
      <g className="an-sway" opacity="0.9">
        <ellipse cx="236" cy="70" rx="40" ry="14" className="f-w" />
        <ellipse cx="256" cy="60" rx="24" ry="14" className="f-w" />
      </g>
      <g className="an-sway d4" opacity="0.7">
        <ellipse cx="66" cy="176" rx="30" ry="10" className="f-w" />
      </g>
      {/* skyline */}
      <g filter={`url(#${id}-shadow)`}>
        {buildings.map(([x, h, w], i) => {
          const top = 360 - h - 70
          const cols = Math.floor((w - 12) / 12)
          const rows = Math.floor((h + 50) / 22)
          return (
            <g key={x}>
              <rect x={x} y={top} width={w} height={360 - top} rx="6" fill={i % 2 ? `url(#${id}-ad)` : undefined} className={i % 2 ? undefined : "f-d"} />
              {Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((__, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={x + 8 + c * 12}
                    y={top + 12 + r * 22}
                    width="6"
                    height="9"
                    rx="1.5"
                    className={`${(r + c + i) % 3 === 0 ? "f-c" : "f-w"} an-twinkle d${((r * 3 + c + i) % 6) + 1}`}
                    opacity="0.85"
                  />
                )),
              )}
            </g>
          )
        })}
      </g>
      <rect x="20" y="358" width="380" height="8" rx="4" className="f-d" opacity="0.2" />

      {/* connection arc to delivery hub */}
      <path d={arc} className="f-n s-a an-dash" strokeWidth="2.5" strokeLinecap="round" />
      <g>
        <circle r="6" className="f-a" />
        <circle r="12" className="f-a" opacity="0.25" />
        <animateMotion dur="3.2s" repeatCount="indefinite" path={arc} />
      </g>
      <g transform="translate(500 176)">
        <g className="an-float">
        <circle r="48" fill={`url(#${id}-ab)`} filter={`url(#${id}-shadow)`} />
        <circle r="48" className="f-n s-a an-ping" strokeWidth="2" />
        <ellipse rx="48" ry="18" className="f-n s-w" strokeWidth="1.5" opacity="0.5" />
        <path d="M 0 -48 V 48" className="s-w" strokeWidth="1.5" opacity="0.5" />
        <ellipse rx="20" ry="48" className="f-n s-w" strokeWidth="1.5" opacity="0.5" />
      </g>
      </g>
      <g transform="translate(456 254)">
        <rect width="88" height="30" rx="15" className="f-d" />
        <text x="44" y="20" textAnchor="middle" className="t-mono f-w" fontSize="10.5" fontWeight="700" letterSpacing="1.2">
          80+ HUB
        </text>
      </g>
      <g transform="translate(286 128)">
        <g className="an-pop">
        <rect x="-26" y="-34" width="52" height="24" rx="12" className="f-w" filter={`url(#${id}-shadow)`} />
        <text y="-18" textAnchor="middle" className="t-mono f-a" fontSize="10" fontWeight="800">
          {tag.slice(0, 5)}
        </text>
      </g>
      </g>
      <circle cx="300" cy="150" r="5" className="f-a" />
    </Frame>
  )
}

/* ───────────────────────────── 5. AI ───────────────────────────── */
export function AiScene({ uid = "ai", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const left = [110, 190, 270, 350].map((y) => [90, y - 20] as const)
  const right = [130, 210, 290].map((y) => [470, y] as const)
  const center: [number, number] = [280, 210]
  const edges = [...left, ...right].map(([x, y]) => `M ${x} ${y} Q ${(x + center[0]) / 2} ${y < center[1] ? y - 30 : y + 30} ${center[0]} ${center[1]}`)
  return (
    <Frame id={id} title={title || "Animated neural network powering an AI chip"} className={className} style={style}>
      {edges.map((d, i) => (
        <g key={d}>
          <path d={d} className={`f-n ${i % 2 ? "s-b" : "s-a"}`} strokeWidth="2" opacity="0.35" />
          <circle r="4.5" className={i % 3 === 0 ? "f-c" : i % 2 ? "f-b" : "f-a"}>
            <animateMotion dur={`${2.2 + (i % 4) * 0.5}s`} begin={`${-i * 0.45}s`} repeatCount="indefinite" path={d} keyPoints={i < 4 ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear" />
          </circle>
        </g>
      ))}
      {[...left, ...right].map(([x, y], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="20" className="f-w" filter={`url(#${id}-shadow)`} />
          <circle r="9" className={`${i % 3 === 0 ? "f-c" : i % 2 ? "f-b" : "f-a"} an-pulse d${(i % 6) + 1}`} />
        </g>
      ))}
      {/* chip */}
      <g transform="translate(280 210)">
        <circle r="92" className="f-n s-a an-ping" strokeWidth="2" />
        <circle r="78" className="f-n s-b an-dash-slow" strokeWidth="1.5" />
        <g className="an-float">
          {[-36, -12, 12, 36].map((p) => (
            <g key={p}>
              <rect x={p - 4} y="-74" width="8" height="18" rx="3" className="f-d" opacity="0.6" />
              <rect x={p - 4} y="56" width="8" height="18" rx="3" className="f-d" opacity="0.6" />
              <rect x="-74" y={p - 4} width="18" height="8" rx="3" className="f-d" opacity="0.6" />
              <rect x="56" y={p - 4} width="18" height="8" rx="3" className="f-d" opacity="0.6" />
            </g>
          ))}
          <rect x="-60" y="-60" width="120" height="120" rx="26" fill={`url(#${id}-ab)`} filter={`url(#${id}-shadow)`} />
          <rect x="-42" y="-42" width="84" height="84" rx="18" className="f-n s-w" strokeWidth="1.5" opacity="0.5" />
          <text y="12" textAnchor="middle" className="t-sans f-w" fontSize="34" fontWeight="800" letterSpacing="-1">
            AI
          </text>
          
        </g>
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 6. COMMERCE ───────────────────────────── */
export function CommerceScene({ uid = "com", symbol = "$", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const belt = "M 120 330 H 450"
  return (
    <Frame id={id} title={title || "Animated online store and order flow"} className={className} style={style}>
      <Ground />
      {/* storefront window */}
      <g filter={`url(#${id}-shadow)`} className="an-float2">
        <rect x="70" y="56" width="300" height="228" rx="24" className="f-w" />
        <rect x="70" y="56" width="300" height="40" rx="20" fill={`url(#${id}-ab)`} />
        <rect x="70" y="80" width="300" height="16" fill={`url(#${id}-ab)`} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={94 + i * 16} cy="76" r="4.5" className="f-w" opacity="0.8" />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${90 + i * 92} 114)`}>
            <rect width="80" height="96" rx="14" className="f-s" />
            <circle cx="40" cy="42" r="22" className={i === 0 ? "f-a" : i === 1 ? "f-b" : "f-c"} opacity="0.85" />
            <rect x="12" y="76" width="40" height="7" rx="3.5" className="f-g" />
            <g className={`an-pop w${i + 1}`}>
              <rect x="10" y="-10" width="38" height="20" rx="10" className="f-d" />
              <text x="29" y="4" textAnchor="middle" className="t-mono f-w" fontSize="10" fontWeight="700">
                {symbol}
                {(i + 2) * 9}
              </text>
            </g>
          </g>
        ))}
        <rect x="90" y="232" width="260" height="34" rx="17" className="f-d" />
        <text x="220" y="254" textAnchor="middle" className="t-mono f-w" fontSize="11" fontWeight="700" letterSpacing="1.5">
          CHECKOUT →
        </text>
      </g>
      {/* conveyor */}
      <rect x="100" y="336" width="370" height="12" rx="6" className="f-d" opacity="0.85" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="-15" y="-28" width="30" height="26" rx="5" className={i % 2 ? "f-b" : "f-c"} />
          <path d="M -15 -18 H 15" className="s-w" strokeWidth="2" opacity="0.6" />
          <animateMotion dur="4.8s" begin={`${-i * 1.2}s`} repeatCount="indefinite" path={belt} />
        </g>
      ))}
      {/* cart */}
      <g transform="translate(430 150)">
        <g className="an-bob">
        <circle r="70" className="f-n s-a an-ping" strokeWidth="2" />
        <circle r="56" fill={`url(#${id}-ab)`} filter={`url(#${id}-shadow)`} />
        <path d="M -26 -18 H -16 L -6 16 H 22 L 28 -8 H -12" className="f-n s-w" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-2" cy="26" r="5" className="f-w" />
        <circle cx="18" cy="26" r="5" className="f-w" />
      </g>
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 7. CODE ───────────────────────────── */
export function CodeScene({ uid = "code", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const lines = [
    [0, 120, "f-a"],
    [20, 150, "f-c"],
    [20, 96, "f-b"],
    [40, 132, "f-w"],
    [20, 70, "f-c"],
    [0, 110, "f-a"],
    [20, 160, "f-b"],
  ] as const
  return (
    <Frame id={id} title={title || "Animated code editor shipping to production"} className={className} style={style}>
      <Ground />
      <g filter={`url(#${id}-shadow)`} className="an-float2">
        <rect x="40" y="62" width="330" height="262" rx="24" className="f-d" />
        <rect x="40" y="62" width="330" height="42" rx="24" className="f-w" opacity="0.06" />
        {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
          <circle key={c} cx={66 + i * 18} cy="83" r="5.5" fill={c} />
        ))}
        <rect x="140" y="77" width="90" height="12" rx="6" className="f-w" opacity="0.12" />
        {lines.map(([indent, w, f], i) => (
          <g key={i} transform={`translate(${64 + indent} ${126 + i * 26})`}>
            <text x="-8" y="9" textAnchor="end" className="t-mono f-w" fontSize="9" opacity="0.3">
              {i + 1}
            </text>
            <rect width={w} height="10" rx="5" className={`${f} an-type w${(i % 5) + 1}`} opacity={f === "f-w" ? 0.5 : 0.95} />
          </g>
        ))}
        <rect x="248" y="282" width="3" height="16" className="f-w an-cursor" />
      </g>
      {/* terminal */}
      <g filter={`url(#${id}-shadow)`} className="an-float">
        <rect x="300" y="228" width="210" height="110" rx="20" className="f-w" />
        <text x="320" y="260" className="t-mono" fontSize="11" fill="#7a7788">
          $ deploy --prod
        </text>
        <g className="an-pop w2">
          <circle cx="326" cy="288" r="9" className="f-a" />
          <path d="M 321 288 l 3.5 3.5 l 6 -7" className="f-n s-w" strokeWidth="2.2" strokeLinecap="round" />
          <text x="344" y="292" className="t-mono f-d" fontSize="11.5" fontWeight="700">
            shipped · 1.2s
          </text>
        </g>
        <rect x="320" y="310" width="170" height="8" rx="4" className="f-g" />
        <rect x="320" y="310" width="170" height="8" rx="4" fill={`url(#${id}-ab)`} className="an-type" />
      </g>
      {/* rocket */}
      <g transform="translate(456 120)">
        <g className="an-float">
        <g transform="rotate(35)">
          <path d="M 0 -52 C 22 -30 22 10 14 30 H -14 C -22 10 -22 -30 0 -52 Z" fill={`url(#${id}-ab)`} />
          <circle cy="-14" r="9" className="f-w" />
          <circle cy="-14" r="5" className="f-d" />
          <path d="M -14 14 L -28 34 L -14 30 Z M 14 14 L 28 34 L 14 30 Z" className="f-d" />
          <path d="M -9 32 Q 0 64 9 32 Z" className="f-c an-pulse" />
        </g>
      </g>
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 8. CLOUD ───────────────────────────── */
export function CloudScene({ uid = "cloud", tag = "CLOUD", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const cloud = "M 170 170 a 52 52 0 0 1 96 -38 a 72 72 0 0 1 134 26 a 46 46 0 0 1 -4 92 H 176 a 40 40 0 0 1 -6 -80 Z"
  const syncs = [210, 290, 370]
  return (
    <Frame id={id} title={title || "Animated cloud infrastructure syncing servers"} className={className} style={style}>
      <Ground />
      <g className="an-float" filter={`url(#${id}-shadow)`}>
        <path d={cloud} fill={`url(#${id}-ab)`} />
        <path d="M 196 200 H 380" className="s-w an-dash" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <text x="284" y="232" textAnchor="middle" className="t-mono f-w" fontSize="12" fontWeight="800" letterSpacing="2">
          {tag.slice(0, 12)}
        </text>
      </g>
      {syncs.map((x, i) => (
        <g key={x}>
          <path d={`M ${x} 262 V 300`} className="s-d an-dash" strokeWidth="2.5" opacity="0.4" />
          <circle r="4" className={i === 1 ? "f-c" : "f-b"}>
            <animateMotion dur="1.6s" begin={`${-i * 0.5}s`} repeatCount="indefinite" path={`M ${x} ${i === 1 ? 300 : 262} V ${i === 1 ? 262 : 300}`} />
          </circle>
        </g>
      ))}
      {syncs.map((x, i) => (
        <g key={`srv-${x}`} transform={`translate(${x - 44} 300)`} filter={`url(#${id}-shadow)`}>
          <rect width="88" height="66" rx="12" className="f-d" />
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(10 ${10 + r * 18})`}>
              <rect width="68" height="12" rx="4" className="f-w" opacity="0.08" />
              <circle cx="58" cy="6" r="3" className={`${(r + i) % 2 ? "f-c" : "f-a"} an-blink d${r + i + 1}`} />
              <rect x="6" y="4" width="28" height="4" rx="2" className="f-w" opacity="0.35" />
            </g>
          ))}
        </g>
      ))}
      <g transform="translate(470 110)">
        <circle r="38" className="f-n s-c an-dash-slow" strokeWidth="2" />
        <g className="an-spin">
          <circle cx="38" r="7" className="f-c" />
        </g>
        <circle r="18" className="f-w" filter={`url(#${id}-shadow)`} />
        <path d="M -7 0 l 5 5 l 9 -10" className="f-n s-a" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(86 110)">
        <g className="an-bob">
        <rect x="-34" y="-22" width="68" height="44" rx="14" className="f-w" filter={`url(#${id}-shadow)`} />
        <text y="5" textAnchor="middle" className="t-mono f-a" fontSize="12" fontWeight="800">
          99.9%
        </text>
      </g>
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 9. TEAM ───────────────────────────── */
export function TeamScene({ uid = "team", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const people = Array.from({ length: 6 }).map((_, i) => {
    const ang = (i / 6) * Math.PI * 2 - Math.PI / 2
    return [280 + Math.cos(ang) * 150, 210 + Math.sin(ang) * 130] as const
  })
  const fills = ["f-a", "f-b", "f-c", "f-a", "f-b", "f-c"]
  return (
    <Frame id={id} title={title || "Animated dedicated engineering team network"} className={className} style={style}>
      <ellipse cx="280" cy="210" rx="150" ry="130" className="f-n s-a an-dash-slow" strokeWidth="1.5" opacity="0.6" />
      {people.map(([x, y], i) => (
        <path key={`l-${i}`} d={`M 280 210 L ${x} ${y}`} className={`f-n ${i % 2 ? "s-b" : "s-a"} an-dash`} strokeWidth="1.8" opacity="0.4" />
      ))}
      {people.map(([x, y], i) => (
        <circle key={`p-${i}`} r="4" className={fills[i]}>
          <animateMotion dur="2.4s" begin={`${-i * 0.4}s`} repeatCount="indefinite" path={`M ${x} ${y} L 280 210`} />
        </circle>
      ))}
      <g transform="translate(280 210)">
        <circle r="70" className="f-n s-a an-ping" strokeWidth="2" />
        <circle r="58" fill={`url(#${id}-ab)`} filter={`url(#${id}-shadow)`} />
        <text y="-2" textAnchor="middle" className="t-sans f-w" fontSize="26" fontWeight="800">
          80+
        </text>
        <text y="18" textAnchor="middle" className="t-mono f-w" fontSize="9" fontWeight="700" letterSpacing="1.5" opacity="0.85">
          ENGINEERS
        </text>
      </g>
      {people.map(([x, y], i) => (
        <g key={`a-${i}`} transform={`translate(${x} ${y})`}>
          <g className={`${i % 2 ? "an-float" : "an-float2"}`}>
            <circle r="30" className="f-w" filter={`url(#${id}-shadow)`} />
            <clipPath id={`${id}-av${i}`}>
              <circle r="26" />
            </clipPath>
            <g clipPath={`url(#${id}-av${i})`}>
              <circle r="26" className="f-s" />
              <circle cy="-6" r="10" className={fills[i]} />
              <ellipse cy="24" rx="20" ry="16" className={fills[i]} opacity="0.85" />
            </g>
            <circle cx="20" cy="-20" r="6" fill="#22c55e" stroke="#fff" strokeWidth="2.5" />
          </g>
        </g>
      ))}
      <g transform="translate(450 70)">
        <g className="an-pop">
        <path d="M 0 0 H 70 a 14 14 0 0 1 14 14 V 30 a 14 14 0 0 1 -14 14 H 18 L 6 54 V 44 a 14 14 0 0 1 -6 -12 Z" className="f-d" />
        <circle cx="26" cy="22" r="3.5" className="f-w an-blink d1" />
        <circle cx="42" cy="22" r="3.5" className="f-w an-blink d2" />
        <circle cx="58" cy="22" r="3.5" className="f-w an-blink d3" />
      </g>
      </g>
    </Frame>
  )
}

/* ───────────────────────────── 10. ANALYTICS ───────────────────────────── */
export function AnalyticsScene({ uid = "ana", title, className, style }: SceneProps) {
  const id = `sc-${uid}`
  const area = "M 70 290 L 70 240 C 110 220, 130 250, 170 210 S 240 170, 270 190 S 330 130, 370 120 L 370 290 Z"
  const line = "M 70 240 C 110 220, 130 250, 170 210 S 240 170, 270 190 S 330 130, 370 120"
  return (
    <Frame id={id} title={title || "Animated analytics dashboard"} className={className} style={style}>
      <Ground />
      <g filter={`url(#${id}-shadow)`}>
        <rect x="40" y="58" width="360" height="270" rx="26" className="f-w" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${62 + i * 108} 80)`}>
          <rect width="96" height="58" rx="14" className={i === 0 ? "f-d" : "f-s"} />
          <rect x="12" y="14" width="40" height="6" rx="3" className={i === 0 ? "f-w" : "f-g"} opacity={i === 0 ? 0.5 : 1} />
          <text x="12" y="44" className={`t-sans ${i === 0 ? "f-w" : "f-d"}`} fontSize="17" fontWeight="800">
            {["+48%", "2.4k", "99.9"][i]}
          </text>
        </g>
      ))}
      <path d={area} fill={`url(#${id}-blobA)`} opacity="0.9" />
      <path d={area} fill={`url(#${id}-ab)`} opacity="0.18" />
      <path d={line} className="f-n s-a an-draw" strokeWidth="4" strokeLinecap="round" />
      {[[170, 210], [270, 190], [370, 120]].map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r="6" className={`f-w s-a an-pop w${i + 1}`} strokeWidth="3" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={70 + i * 75} y="296" width="40" height="6" rx="3" className="f-g" />
      ))}
      {/* donut */}
      <g transform="translate(456 140)">
        <circle r="62" className="f-w" filter={`url(#${id}-shadow)`} />
        <g className="an-spin">
          <circle r="42" className="f-n s-a" strokeWidth="18" strokeDasharray="120 264" />
          <circle r="42" className="f-n s-b" strokeWidth="18" strokeDasharray="80 264" strokeDashoffset="-120" />
          <circle r="42" className="f-n s-c" strokeWidth="18" strokeDasharray="64 264" strokeDashoffset="-200" />
        </g>
        <circle r="24" className="f-w" />
      </g>
      {/* magnifier */}
      <g transform="translate(450 296)">
        <g className="an-bob">
        <circle r="34" className="f-w s-d" strokeWidth="8" />
        <circle r="34" fill={`url(#${id}-ab)`} opacity="0.2" />
        <path d="M 24 24 L 52 52" className="s-d" strokeWidth="12" strokeLinecap="round" />
        <path d="M -16 6 L -4 -6 L 6 2 L 18 -12" className="f-n s-a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      </g>
    </Frame>
  )
}

export const SCENES: Record<SceneKind, (p: SceneProps) => React.JSX.Element> = {
  migration: MigrationScene,
  cost: CostScene,
  compliance: ComplianceScene,
  city: CityScene,
  ai: AiScene,
  commerce: CommerceScene,
  code: CodeScene,
  cloud: CloudScene,
  team: TeamScene,
  analytics: AnalyticsScene,
}

export function Scene({ kind, ...props }: SceneProps & { kind: SceneKind }) {
  const Cmp = SCENES[kind] || CodeScene
  return <Cmp {...props} />
}
