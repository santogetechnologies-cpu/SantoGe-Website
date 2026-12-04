"use client"

import React, { useId } from "react"
import { Scene } from "@/components/scenes"
import type { SceneKind } from "@/lib/page-theme"

/*
 * Shared animated visuals used across every inner page.
 * All colours resolve to the per-page palette (CSS vars set by StudioPage),
 * and all motion is CSS/SMIL so it stays GPU-cheap and SSR-safe.
 */

const MONO = "ui-monospace, 'JetBrains Mono', Menlo, monospace"
const SANS = "'Inter Tight', ui-sans-serif, system-ui, sans-serif"

function useUid(prefix: string) {
  return `${prefix}${useId().replace(/[^a-zA-Z0-9]/g, "")}`
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-ab`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" className="st-a" />
        <stop offset="1" className="st-b" />
      </linearGradient>
      <linearGradient id={`${id}-bc`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" className="st-b" />
        <stop offset="1" className="st-c" />
      </linearGradient>
      <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" className="st-a" />
        <stop offset="0.5" className="st-b" />
        <stop offset="1" className="st-c" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" className="st-a" stopOpacity="0.35" />
        <stop offset="1" className="st-a" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-sh`} filterUnits="userSpaceOnUse" x="-100" y="-100" width="1200" height="600">
        <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#140a28" floodOpacity="0.18" />
      </filter>
    </defs>
  )
}

function LiveLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider font-semibold ${
        light ? "text-white/85" : "text-[#e01e1e]"
      }`}
    >
      <span className="relative flex w-2 h-2">
        <span className="absolute inset-0 rounded-full animate-ping" style={{ background: "var(--accent-2)", opacity: 0.6 }} />
        <span className="relative w-2 h-2 rounded-full" style={{ background: light ? "var(--accent-3)" : "var(--accent)" }} />
      </span>
      {children}
    </span>
  )
}

/* ─────────────────────────── Architecture pipeline ─────────────────────────── */
export function ArchitecturePipelineSvg({
  countryShort = "GLOBAL",
  cloudRegion = "Sovereign Regional VPC",
  compliance = "Enterprise Security & NDA",
  stack = ["Next.js", "Python / FastAPI", "PostgreSQL", "Playwright QA"],
}: {
  countryShort?: string
  cloudRegion?: string
  compliance?: string
  stack?: string[]
}) {
  const id = useUid("ap")
  const nodes = [
    { x: 20, k: "01", t: "Your Repo", l1: "100% IP Ownership", l2: "Mutual NDA · Day 1", icon: "repo" },
    { x: 236, k: "02", t: "Build & AI", l1: `${stack[0] || "Next.js"} · ${stack[1] || "Python"}`.slice(0, 26), l2: `${stack[2] || "PostgreSQL"} · RAG`.slice(0, 26), icon: "ai" },
    { x: 452, k: "03", t: "QA Gate", l1: "Playwright CI", l2: compliance.slice(0, 26), icon: "qa" },
    { x: 668, k: "04", t: `${countryShort} Cloud`.slice(0, 16), l1: "Zero-downtime CI/CD", l2: "< 1.5s edge delivery", icon: "cloud" },
  ]
  const flows = [0, 1, 2].map((i) => `M ${nodes[i].x + 172} 104 C ${nodes[i].x + 200} 70, ${nodes[i + 1].x - 28} 138, ${nodes[i + 1].x} 104`)
  return (
    <div className="sg-band-deep w-full p-5 sm:p-7">
      <div className="sg-hero-mesh" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <LiveLabel light>Live {countryShort} production delivery topology</LiveLabel>
        <span className="text-[10.5px] font-mono text-white/60">{cloudRegion.split("/")[0].trim()}</span>
      </div>
      <svg
        viewBox="0 0 860 200"
        width={860}
        height={200}
        style={{ width: "100%", height: "auto", aspectRatio: "860 / 200" }}
        className="sc block w-full h-auto select-none"
        role="img"
        aria-label={`Animated architecture pipeline for ${countryShort} deployment`}
      >
        <Defs id={id} />
        {flows.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke={`url(#${id}-h)`} strokeWidth="2.5" className="an-dash" opacity="0.9" />
            {[0, 1].map((k) => (
              <circle key={k} r="4.5" className={k ? "f-c" : "f-w"}>
                <animateMotion dur="2.2s" begin={`${-(i * 0.5 + k * 1.1)}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        ))}
        {nodes.map((n, i) => {
          const hot = i === 1
          return (
            <g key={n.k} transform={`translate(${n.x} 34)`}>
              <g className={i % 2 ? "an-float2" : "an-float"}>
                <rect width="172" height="140" rx="22" fill={hot ? `url(#${id}-ab)` : "rgba(255,255,255,0.08)"} stroke="rgba(255,255,255,0.18)" />
                <rect x="16" y="16" width="34" height="34" rx="11" fill={hot ? "rgba(255,255,255,0.22)" : `url(#${id}-ab)`} />
                {n.icon === "repo" && <path d="M 26 26 h 14 v 14 h -14 z M 30 22 v 4 M 36 22 v 4" className="f-n s-w" strokeWidth="2" strokeLinecap="round" transform="translate(0 2)" />}
                {n.icon === "ai" && (
                  <g>
                    <circle cx="33" cy="33" r="7" className="f-n s-w" strokeWidth="2" />
                    <circle cx="33" cy="33" r="2.5" className="f-w an-pulse" />
                  </g>
                )}
                {n.icon === "qa" && <path d="M 25 33 l 5 5 l 11 -11" className="f-n s-w" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
                {n.icon === "cloud" && <path d="M 24 38 a 6 6 0 0 1 3 -11 a 8 8 0 0 1 15 2 a 5 5 0 0 1 0 9 z" className="f-w" />}
                <text x="62" y="31" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.65)" fontFamily={MONO} letterSpacing="1.2">
                  {n.k}
                </text>
                <text x="62" y="46" fontSize="13" fontWeight="700" fill="#fff" fontFamily={SANS}>
                  {n.t}
                </text>
                <text x="16" y="88" fontSize="11" fill="rgba(255,255,255,0.86)" fontFamily={SANS}>
                  {n.l1}
                </text>
                <text x="16" y="106" fontSize="11" fill="rgba(255,255,255,0.62)" fontFamily={SANS}>
                  {n.l2}
                </text>
                <rect x="16" y="120" width="140" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
                <rect x="16" y="120" width="140" height="5" rx="2.5" fill={hot ? "#fff" : `url(#${id}-h)`} className={`an-type w${i + 1}`} />
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ─────────────────────────── Savings radial ─────────────────────────── */
export function ConversionCostRadialSvg({
  savingsLabel = "50–70% Lower Burn",
  currencyCode = "USD",
}: {
  savingsLabel?: string
  currencyCode?: string
}) {
  const id = useUid("cr")
  const pct = (savingsLabel.match(/(\d{2})/)?.[1] as string) || "65"
  const len = 2 * Math.PI * 34
  return (
    <div className="flex items-center gap-4 p-4 rounded-3xl bg-white border border-[#e01e1e]/20 shadow-[0_20px_50px_-30px_rgba(20,10,40,0.35)]">
      <svg viewBox="0 0 84 84" width={76} height={76} className="sc shrink-0 block" aria-hidden="true">
        <Defs id={id} />
        <circle cx="42" cy="42" r="34" fill="none" className="s-g" strokeWidth="8" />
        <circle
          cx="42"
          cy="42"
          r="34"
          fill="none"
          stroke={`url(#${id}-ab)`}
          strokeWidth="8"
          strokeLinecap="round"
          transform="rotate(-90 42 42)"
          className="an-draw"
          style={{ "--len": Math.round(len) } as React.CSSProperties}
        />
        <text x="42" y="47" textAnchor="middle" fontSize="16" fontWeight="800" className="f-d" fontFamily={SANS}>
          {pct}%
        </text>
      </svg>
      <div className="space-y-0.5 text-xs">
        <span className="font-mono uppercase tracking-wider text-[#e01e1e] block font-semibold">{currencyCode} capital advantage</span>
        <strong className="text-sm sm:text-base font-semibold text-[#111111] block">{savingsLabel}</strong>
        <span className="text-[#4a4a4a] block">Permanent 80+ engineering team · zero middleman markup</span>
      </div>
    </div>
  )
}

/* ─────────────────────────── 24h overlap timeline ─────────────────────────── */
export function LiveOverlapTimelineSvg({
  countryName = "US",
  overlapWindow = "Daily live sprint overlap + overnight builds",
}: {
  countryName?: string
  overlapWindow?: string
}) {
  const id = useUid("lo")
  const arc = "M 30 70 Q 380 -20 730 70"
  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-white border border-black/10 space-y-2 overflow-hidden">
      <div className="flex items-center justify-between gap-3 text-[11px] font-mono">
        <LiveLabel>24-hour {countryName} + India velocity</LiveLabel>
        <span className="text-[#6b6b6b] hidden sm:inline truncate">{overlapWindow}</span>
      </div>
      <svg
        viewBox="0 0 760 120"
        width={760}
        height={120}
        style={{ width: "100%", height: "auto", aspectRatio: "760 / 120" }}
        className="sc block w-full h-auto select-none"
        role="img"
        aria-label="Daily timezone overlap and overnight build cycle"
      >
        <Defs id={id} />
        <linearGradient id={`${id}-day`} x1="0" x2="1">
          <stop offset="0" className="st-d" />
          <stop offset="0.38" className="st-a" />
          <stop offset="0.62" className="st-b" />
          <stop offset="1" className="st-d" />
        </linearGradient>
        <path d={arc} fill="none" className="s-g an-dash-slow" strokeWidth="1.5" />
        <g>
          <circle r="11" className="f-c" />
          <circle r="18" className="f-c" opacity="0.25" />
          <animateMotion dur="9s" repeatCount="indefinite" path={arc} />
        </g>
        <rect x="10" y="78" width="740" height="34" rx="17" fill={`url(#${id}-day)`} />
        <rect x="282" y="82" width="196" height="26" rx="13" fill="#fff" />
        <rect x="282" y="82" width="196" height="26" rx="13" fill="#fff" className="an-shimmer" opacity="0.6" />
        <text x="30" y="100" fontSize="10" fontWeight="700" fill="#fff" fontFamily={MONO} letterSpacing="0.8">
          01 · DEEP BUILD + QA
        </text>
        <text x="380" y="100" textAnchor="middle" fontSize="10" fontWeight="800" className="f-d" fontFamily={MONO} letterSpacing="0.8">
          02 · LIVE {countryName.toUpperCase().slice(0, 8)} OVERLAP
        </text>
        <text x="730" y="100" textAnchor="end" fontSize="10" fontWeight="700" fill="#fff" fontFamily={MONO} letterSpacing="0.8">
          03 · PRs BY YOUR MORNING
        </text>
      </svg>
    </div>
  )
}

/* ─────────────────────────── 4-phase roadmap ─────────────────────────── */
export function SprintRoadmapSvg({
  countryShort = "GLOBAL",
  timeline = "6–14 weeks",
}: {
  countryShort?: string
  timeline?: string
}) {
  const id = useUid("sr")
  const ms = [
    { x: 20, num: "01", title: "NDA & Discovery", sub: "Week 1 · scope lock" },
    { x: 232, num: "02", title: "Figma & Schema", sub: "Weeks 2–3 · API specs" },
    { x: 444, num: "03", title: "Bi-weekly Sprints", sub: "Staging + Playwright" },
    { x: 656, num: "04", title: `${countryShort} Go-Live`.slice(0, 18), sub: "100% Git IP transfer" },
  ]
  const track = "M 106 40 L 742 40"
  return (
    <div className="w-full rounded-3xl bg-white border border-black/10 p-5 sm:p-7 space-y-3 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LiveLabel>Transparent 4-stage execution cadence</LiveLabel>
        <span className="text-[11px] font-mono text-[#6b6b6b]">Target rollout: {timeline}</span>
      </div>
      <svg
        viewBox="0 0 860 168"
        width={860}
        height={168}
        style={{ width: "100%", height: "auto", aspectRatio: "860 / 168" }}
        className="sc block w-full h-auto select-none"
        role="img"
        aria-label="4-stage software engineering roadmap"
      >
        <Defs id={id} />
        <path d={track} className="s-g" strokeWidth="6" strokeLinecap="round" />
        <path d={track} stroke={`url(#${id}-h)`} strokeWidth="6" strokeLinecap="round" fill="none" className="an-draw" style={{ "--len": 640 } as React.CSSProperties} />
        <g>
          <circle r="7" className="f-w s-a" strokeWidth="3" />
          <animateMotion dur="5.5s" repeatCount="indefinite" path={track} keyPoints="0;1;1" keyTimes="0;0.55;1" calcMode="linear" />
        </g>
        {ms.map((m, i) => (
          <g key={m.num}>
            <g transform={`translate(${m.x + 86} 40)`}>
              <circle r="22" fill={`url(#${id}-glow)`} className={`an-pulse d${i + 1}`} />
              <circle r="15" fill={i % 2 ? `url(#${id}-bc)` : `url(#${id}-ab)`} filter={`url(#${id}-sh)`} />
              <text y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff" fontFamily={MONO}>
                {m.num}
              </text>
            </g>
            <g transform={`translate(${m.x} 76)`}>
              <rect width="174" height="82" rx="18" fill="#fff" stroke="rgba(17,17,17,0.08)" filter={`url(#${id}-sh)`} />
              <rect width="174" height="5" rx="2.5" fill={i % 2 ? `url(#${id}-bc)` : `url(#${id}-ab)`} />
              <text x="16" y="32" fontSize="9.5" fontWeight="700" className="f-a" fontFamily={MONO} letterSpacing="1.2">
                PHASE {m.num}
              </text>
              <text x="16" y="52" fontSize="14" fontWeight="700" fill="#14141a" fontFamily={SANS}>
                {m.title}
              </text>
              <text x="16" y="69" fontSize="10.5" fill="#6b6b6b" fontFamily={SANS}>
                {m.sub}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ─────────────────────────── Orbital capability mesh ─────────────────────────── */
export function HeroOrbitalVisualSvg({
  eyebrow = "80+ Permanent Specialists",
  title = "Full-Stack + Private AI Architecture",
  nodes = ["Next.js / React", "Python / FastAPI", "AI RAG / MCP", "Playwright QA"],
  footerLeft = "UK-Registered IP",
  footerRight = "Mutual NDA · 100% Ownership",
}: {
  eyebrow?: string
  title?: string
  nodes?: [string, string, string, string] | string[]
  footerLeft?: string
  footerRight?: string
}) {
  const id = useUid("ho")
  const pos = [
    { x: 14, y: 22 },
    { x: 262, y: 22 },
    { x: 14, y: 198 },
    { x: 262, y: 198 },
  ]
  const fills = ["f-a", "f-b", "f-c", "f-a"]
  return (
    <div className="sg-glass sg-glass-hover p-6 sm:p-7 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <LiveLabel>{eyebrow}</LiveLabel>
        <span className="sg-tag text-[10px]">Production mesh</span>
      </div>
      <svg
        viewBox="0 0 420 270"
        width={420}
        height={270}
        style={{ width: "100%", height: "auto", aspectRatio: "420 / 270" }}
        className="sc block w-full h-auto select-none"
        role="img"
        aria-label={title}
      >
        <Defs id={id} />
        <circle cx="210" cy="135" r="120" fill={`url(#${id}-glow)`} />
        <g transform="translate(210 135)">
          <circle r="98" fill="none" className="s-a an-dash-slow" strokeWidth="1.4" opacity="0.5" />
          <g className="an-spin">
            <circle r="98" fill="none" stroke="none" />
            <circle cx="98" r="6" className="f-b" />
            <circle cx="-98" r="4" className="f-c" />
          </g>
          <circle r="64" fill="none" className="s-b an-dash" strokeWidth="1.4" opacity="0.6" />
          <g className="an-spin-r">
            <circle r="64" fill="none" stroke="none" />
            <circle cy="64" r="5" className="f-a" />
          </g>
        </g>
        {pos.map((p, i) => {
          const d = `M ${p.x + 72} ${p.y + 25} L 210 135`
          return (
            <g key={i}>
              <path d={d} className={`${i % 2 ? "s-b" : "s-a"} an-dash`} strokeWidth="1.8" opacity="0.55" fill="none" />
              <circle r="3.5" className={fills[i]}>
                <animateMotion dur="2s" begin={`${-i * 0.5}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          )
        })}
        <g transform="translate(210 135)">
          <circle r="44" className="f-n s-a an-ping" strokeWidth="2" />
          <circle r="36" fill={`url(#${id}-ab)`} filter={`url(#${id}-sh)`} />
          <text y="-1" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily={MONO}>
            SANTOGE
          </text>
          <text y="13" textAnchor="middle" fontSize="8.5" fill="rgba(255,255,255,0.85)" fontFamily={MONO}>
            80+ CORE
          </text>
        </g>
        {pos.map((p, i) => (
          <g key={`n${i}`} transform={`translate(${p.x} ${p.y})`}>
            <g className={i % 2 ? "an-float2" : "an-float"}>
              <rect width="144" height="50" rx="16" fill="#fff" stroke="rgba(17,17,17,0.08)" filter={`url(#${id}-sh)`} />
              <rect x="10" y="11" width="28" height="28" rx="9" className={fills[i]} opacity="0.16" />
              <circle cx="24" cy="25" r="6" className={`${fills[i]} an-pulse d${i + 1}`} />
              <text x="46" y="29" fontSize="11" fontWeight="600" fill="#1f1d29" fontFamily={SANS}>
                {(nodes[i] || "Engineering").slice(0, 16)}
              </text>
            </g>
          </g>
        ))}
      </svg>
      <div className="pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#4a4a4a]">
        <strong className="text-[#111111]">{footerLeft}</strong>
        <span>{footerRight}</span>
      </div>
    </div>
  )
}

/* ─────────────────────────── Global corridor banner (all inner pages) ─────────────────────────── */
export function StudioSvgConstellationBanner() {
  const id = useUid("cb")
  const hubs = [
    { x: 110, y: 70, label: "US · EST/PST" },
    { x: 300, y: 50, label: "UK · GMT" },
    { x: 480, y: 92, label: "UAE · GST" },
    { x: 220, y: 134, label: "CA · EST/MST" },
    { x: 640, y: 148, label: "AU · AEST" },
  ]
  const india = { x: 900, y: 104 }
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-14" aria-hidden="true">
      <div className="sg-band-deep px-5 py-6 sm:px-8">
        <div className="sg-hero-mesh">
          <i />
          <i />
          <i />
        </div>
        <svg
          viewBox="0 0 1120 200"
          width={1120}
          height={200}
          style={{ width: "100%", height: "auto", aspectRatio: "1120 / 200" }}
          className="sc block w-full h-auto select-none"
        >
          <Defs id={id} />
          {hubs.map((h, i) => {
            const d = `M ${h.x} ${h.y} Q ${(h.x + india.x) / 2} ${Math.min(h.y, india.y) - 70 - i * 6} ${india.x} ${india.y}`
            return (
              <g key={h.label}>
                <path d={d} fill="none" stroke={`url(#${id}-h)`} strokeWidth="1.8" className="an-dash" opacity="0.75" />
                <circle r="4" className={i % 2 ? "f-c" : "f-w"}>
                  <animateMotion dur={`${3 + i * 0.4}s`} begin={`${-i * 0.7}s`} repeatCount="indefinite" path={d} />
                </circle>
                <g transform={`translate(${h.x} ${h.y})`}>
                  <circle r="14" className="f-b an-ping" opacity="0.5" />
                  <circle r="6" className="f-w" />
                  <text y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.85)" fontFamily={MONO} letterSpacing="1">
                    {h.label}
                  </text>
                </g>
              </g>
            )
          })}
          <g transform={`translate(${india.x} ${india.y})`}>
            <circle r="56" className="f-a an-ping" opacity="0.4" />
            <circle r="40" fill={`url(#${id}-ab)`} />
            <text y="-2" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily={SANS}>
              80+
            </text>
            <text y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="rgba(255,255,255,0.9)" fontFamily={MONO}>
              INDIA HUB
            </text>
          </g>
          <text x="1090" y="186" textAnchor="end" fontSize="11" fill="rgba(255,255,255,0.55)" fontFamily={MONO} letterSpacing="1.5">
            ONE TEAM · FIVE TIMEZONES · ZERO HANDOFF GAPS
          </text>
        </svg>
      </div>
    </div>
  )
}

/* ─────────────────────────── Annotated blueprint ─────────────────────────── */
const IMAGE_SCENE: Record<string, SceneKind> = {
  "blog-transformation": "migration",
  "blog-ai-automation": "ai",
  "blog-ml-analytics": "ai",
  "blog-business-analytics": "analytics",
  "blog-data-analysis": "analytics",
  "blog-data-analytics-team": "team",
  "blog-software-collaboration": "team",
  "blog-software-development": "code",
  "case-ecommerce": "commerce",
  "case-analytics": "analytics",
  "case-automation": "cloud",
  "case-marketing": "cost",
  "case-software": "code",
  "case-web-systems": "cloud",
}

export function AnnotatedBlueprintSvg({
  eyebrow = "Annotated Reference Architecture",
  title = "End-to-End Encrypted Cloud, AI & Product Topology",
  layers = ["Next.js Edge UI + Auth", "Python / Node API & MCP", "PostgreSQL RLS + pgvector", "Playwright CI & Sovereign VPC"],
  imageSrc = "/images/blog-software-collaboration.svg",
}: {
  eyebrow?: string
  title?: string
  layers?: string[]
  imageSrc?: string
}) {
  const id = useUid("ab")
  const key = imageSrc.split("/").pop()?.replace(/\.\w+$/, "") || ""
  const kind = IMAGE_SCENE[key] || "code"
  const callouts = [
    { x: 20, y: 22, num: "01", t: "Presentation & SSO", s: layers[0] || "Next.js + RBAC" },
    { x: 470, y: 22, num: "02", t: "Service & AI Mesh", s: layers[1] || "FastAPI / MCP" },
    { x: 20, y: 168, num: "03", t: "Data & Isolation", s: layers[2] || "PostgreSQL RLS" },
    { x: 470, y: 168, num: "04", t: "QA & Cloud Gate", s: layers[3] || "Playwright + VPC" },
  ]
  return (
    <section className="sg-glass p-6 sm:p-8 space-y-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1.5">
          <LiveLabel>{eyebrow}</LiveLabel>
          <h3 className="text-lg sm:text-xl font-semibold text-[#111111]">{title}</h3>
        </div>
        <span className="sg-tag text-[10px]">Annotated callouts · 01–04</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 rounded-3xl p-3 sm:p-4" style={{ background: "linear-gradient(160deg, #fff, var(--soft))" }}>
          <svg
            viewBox="0 0 720 260"
            width={720}
            height={260}
            style={{ width: "100%", height: "auto", aspectRatio: "720 / 260" }}
            className="sc block w-full h-auto select-none"
            role="img"
            aria-label={title}
          >
            <Defs id={id} />
            <circle cx="360" cy="130" r="110" fill={`url(#${id}-glow)`} />
            <circle cx="360" cy="130" r="84" fill="none" className="s-a an-dash-slow" strokeWidth="1.4" opacity="0.5" />
            <g transform="translate(360 130)">
              <g className="an-spin">
                <circle r="84" fill="none" stroke="none" />
                <circle cx="84" r="5" className="f-c" />
              </g>
            </g>
            {callouts.map((c, i) => {
              const sx = c.x < 300 ? c.x + 230 : c.x
              const d = `M ${sx} ${c.y + 34} Q ${(sx + 360) / 2} ${c.y + 34} 360 130`
              return (
                <g key={c.num}>
                  <path d={d} fill="none" stroke={`url(#${id}-h)`} strokeWidth="2" className="an-dash" />
                  <circle r="3.5" className="f-b">
                    <animateMotion dur="2.4s" begin={`${-i * 0.6}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              )
            })}
            <g transform="translate(360 130)">
              <circle r="52" className="f-n s-a an-ping" strokeWidth="2" />
              <rect x="-62" y="-40" width="124" height="80" rx="22" fill={`url(#${id}-ab)`} filter={`url(#${id}-sh)`} />
              <text y="-2" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily={MONO} letterSpacing="1">
                PRODUCTION
              </text>
              <text y="16" textAnchor="middle" fontSize="9.5" fill="rgba(255,255,255,0.85)" fontFamily={MONO}>
                100% IP CORE
              </text>
            </g>
            {callouts.map((c, i) => (
              <g key={`b${c.num}`} transform={`translate(${c.x} ${c.y})`}>
                <g className={i % 2 ? "an-float2" : "an-float"}>
                  <rect width="230" height="68" rx="18" fill="#fff" stroke="rgba(17,17,17,0.08)" filter={`url(#${id}-sh)`} />
                  <rect x="14" y="16" width="36" height="36" rx="12" fill={i % 2 ? `url(#${id}-bc)` : `url(#${id}-ab)`} />
                  <text x="32" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily={MONO}>
                    {c.num}
                  </text>
                  <text x="62" y="32" fontSize="12.5" fontWeight="700" fill="#1f1d29" fontFamily={SANS}>
                    {c.t}
                  </text>
                  <text x="62" y="50" fontSize="10.5" fill="#6b6b6b" fontFamily={MONO}>
                    {c.s.slice(0, 24)}
                  </text>
                </g>
              </g>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-4 rounded-3xl p-4 flex flex-col gap-3" style={{ background: "linear-gradient(160deg, var(--soft), #fff)" }}>
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#e01e1e] uppercase font-semibold">Visual schematic</span>
            <span className="text-[#6b6b6b]">UK + India 80+</span>
          </div>
          <Scene kind={kind} uid={`${id}s`} title={title} />
          <p className="text-xs text-[#4a4a4a] leading-relaxed">
            Every system ships with clean Git repositories, automated Playwright coverage and mutual NDA governance from day 1.
          </p>
        </div>
      </div>
    </section>
  )
}
