"use client"

import React, { useId } from "react"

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
  const uid = useId().replace(/:/g, "")
  const gradId = `sgLineGrad_${uid}`

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-[#FAFAF7] via-white to-[#f6efef] border border-black/10 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#e01e1e]">
          <span className="w-2 h-2 rounded-full bg-[#e01e1e] sg-svg-pulse" />
          Live {countryShort} Production Delivery Topology
        </span>
        <span className="text-[10.5px] font-mono text-[#6b6b6b]">{cloudRegion.split("/")[0].trim()}</span>
      </div>

      <svg
        viewBox="0 0 860 190"
        width={860}
        height={190}
        style={{ width: "100%", height: "auto", aspectRatio: "860 / 190" }}
        className="block w-full h-auto select-none"
        role="img"
        aria-label={`Animated architecture pipeline for ${countryShort} deployment`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF8FA3" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#E01E1E" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FF8FA3" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={`${gradId}_core`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E01E1E" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
        </defs>

        {/* Subtle Orbit Ring Accent */}
        <circle cx="430" cy="95" r="78" fill="none" stroke="#E01E1E" strokeOpacity="0.12" strokeWidth="1.2" strokeDasharray="4 6" className="sg-svg-spin-slow" />

        {/* Flowing Pipeline Connectors */}
        <path d="M 195 95 L 250 95" stroke={`url(#${gradId})`} strokeWidth="2.5" strokeLinecap="round" className="sg-svg-dash" />
        <path d="M 425 95 L 475 95" stroke={`url(#${gradId})`} strokeWidth="2.5" strokeLinecap="round" className="sg-svg-dash" />
        <path d="M 650 95 L 700 95" stroke={`url(#${gradId})`} strokeWidth="2.5" strokeLinecap="round" className="sg-svg-dash" />

        {/* Node 1: Client Git & NDA Ownership */}
        <g className="sg-svg-float">
          <rect x="19" y="46" width="178" height="106" rx="18" fill="#E01E1E" fillOpacity="0.04" />
          <rect x="16" y="42" width="178" height="106" rx="18" fill="#FFFFFF" stroke="#E01E1E" strokeOpacity="0.16" />
          <circle cx="40" cy="68" r="8" fill="#E01E1E" fillOpacity="0.08" />
          <circle cx="40" cy="68" r="3.5" fill="#E01E1E" className="sg-svg-pulse" />
          <text x="56" y="72" fontSize="10" fontWeight="700" fill="#E01E1E" fontFamily="ui-monospace, monospace">01 · YOUR REPO</text>
          <text x="32" y="98" fontSize="14" fontWeight="600" fill="#1F2937" fontFamily="ui-sans-serif, system-ui, sans-serif">100% IP Ownership</text>
          <text x="32" y="118" fontSize="10.5" fill="#6B7280" fontFamily="ui-sans-serif, system-ui, sans-serif">Direct GitHub Commits</text>
          <text x="32" y="133" fontSize="10.5" fill="#6B7280" fontFamily="ui-sans-serif, system-ui, sans-serif">&amp; Signed Mutual NDA</text>
        </g>

        {/* Node 2: Application & Private AI Layer */}
        <g>
          <rect x="253" y="38" width="174" height="122" rx="18" fill="#E01E1E" fillOpacity="0.12" />
          <rect x="250" y="34" width="174" height="122" rx="18" fill={`url(#${gradId}_core)`} />
          <circle cx="272" cy="60" r="4" fill="#FFFFFF" className="sg-svg-pulse" />
          <text x="284" y="64" fontSize="10" fontWeight="700" fill="#FFE4E6" fontFamily="ui-monospace, monospace">02 · BUILD &amp; AI</text>
          <text x="266" y="90" fontSize="14" fontWeight="600" fill="#FFFFFF" fontFamily="ui-sans-serif, system-ui, sans-serif">Full-Stack + RAG</text>
          <text x="266" y="111" fontSize="10.5" fill="#FFF1F2" fontFamily="ui-sans-serif, system-ui, sans-serif">{stack[0] || "Next.js"} · {stack[1] || "Python"}</text>
          <text x="266" y="128" fontSize="10.5" fill="#FFF1F2" fontFamily="ui-sans-serif, system-ui, sans-serif">{stack[2] || "PostgreSQL"} · MCP</text>
        </g>

        {/* Node 3: Automated QA & Compliance Gate */}
        <g className="sg-svg-float">
          <rect x="479" y="46" width="174" height="106" rx="18" fill="#E01E1E" fillOpacity="0.05" />
          <rect x="476" y="42" width="174" height="106" rx="18" fill="#FFFFFF" stroke="#E01E1E" strokeOpacity="0.26" strokeWidth="1.5" />
          <circle cx="498" cy="68" r="4" fill="#16A34A" className="sg-svg-pulse" />
          <text x="510" y="72" fontSize="10" fontWeight="700" fill="#16A34A" fontFamily="ui-monospace, monospace">03 · QA &amp; AUDIT</text>
          <text x="492" y="98" fontSize="14" fontWeight="600" fill="#1F2937" fontFamily="ui-sans-serif, system-ui, sans-serif">Playwright CI Gate</text>
          <text x="492" y="118" fontSize="10.5" fill="#6B7280" fontFamily="ui-sans-serif, system-ui, sans-serif">{compliance.slice(0, 24)}</text>
          <text x="492" y="133" fontSize="10.5" fill="#6B7280" fontFamily="ui-sans-serif, system-ui, sans-serif">Zero-Regression Checks</text>
        </g>

        {/* Node 4: Sovereign Cloud VPC */}
        <g>
          <rect x="703" y="46" width="144" height="106" rx="18" fill="#E01E1E" fillOpacity="0.04" />
          <rect x="700" y="42" width="144" height="106" rx="18" fill="#FFFFFF" stroke="#E01E1E" strokeOpacity="0.16" />
          <circle cx="722" cy="68" r="4" fill="#E01E1E" className="sg-svg-pulse" />
          <text x="734" y="72" fontSize="10" fontWeight="700" fill="#E01E1E" fontFamily="ui-monospace, monospace">04 · CLOUD</text>
          <text x="716" y="98" fontSize="13.5" fontWeight="600" fill="#1F2937" fontFamily="ui-sans-serif, system-ui, sans-serif">{countryShort} Region</text>
          <text x="716" y="118" fontSize="10" fill="#6B7280" fontFamily="ui-sans-serif, system-ui, sans-serif">Zero-Downtime CI/CD</text>
          <text x="716" y="133" fontSize="10" fill="#6B7280" fontFamily="ui-sans-serif, system-ui, sans-serif">&lt;1.5s Edge Delivery</text>
        </g>
      </svg>
    </div>
  )
}

export function ConversionCostRadialSvg({
  savingsLabel = "50–70% Lower Burn",
  currencyCode = "USD",
}: {
  savingsLabel?: string
  currencyCode?: string
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-white via-[#FFF7F8] to-[#FFF0F2] border border-[#E01E1E]/20 text-[#111111] shadow-sm">
      <svg
        viewBox="0 0 84 84"
        width={64}
        height={64}
        style={{ width: "64px", height: "64px" }}
        className="shrink-0 block"
        aria-hidden="true"
      >
        <circle cx="42" cy="42" r="34" fill="none" stroke="rgba(224,30,30,0.14)" strokeWidth="6" />
        <circle
          cx="42"
          cy="42"
          r="34"
          fill="none"
          stroke="#E01E1E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="145 214"
          transform="rotate(-90 42 42)"
          className="sg-svg-pulse"
        />
        <text x="42" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#E01E1E" fontFamily="ui-monospace, monospace">
          65%
        </text>
      </svg>
      <div className="space-y-0.5 text-xs">
        <span className="font-mono uppercase tracking-wider text-[#e01e1e] block">{currencyCode} Capital Advantage</span>
        <strong className="text-sm sm:text-base font-semibold text-[#111111] block">{savingsLabel}</strong>
        <span className="text-[#4a4a4a] block">Permanent 80+ engineering team · Zero middleman markups</span>
      </div>
    </div>
  )
}

export function LiveOverlapTimelineSvg({
  countryName = "US",
  overlapWindow = "Daily live sprint overlap + overnight builds",
}: {
  countryName?: string
  overlapWindow?: string
}) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-black/10 space-y-2.5">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#e01e1e] uppercase tracking-wider inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#e01e1e] sg-svg-pulse" />
          24-Hour {countryName} + India Continuous Velocity
        </span>
        <span className="text-[#6b6b6b] hidden sm:inline">{overlapWindow}</span>
      </div>

      <svg
        viewBox="0 0 760 46"
        width={760}
        height={46}
        style={{ width: "100%", height: "auto", aspectRatio: "760 / 46" }}
        className="block w-full h-auto select-none"
        role="img"
        aria-label="Daily timezone overlap and overnight build cycle"
      >
        <rect x="2" y="8" width="756" height="30" rx="15" fill="#F3F2EE" />
        <rect x="6" y="12" width="300" height="22" rx="11" fill="#111111" fillOpacity="0.09" />
        <text x="20" y="27" fontSize="10" fontWeight="600" fill="#111111" fontFamily="ui-monospace, monospace">
          01 · DEEP ENGINEERING &amp; QA SPRINTS
        </text>

        <rect x="310" y="12" width="234" height="22" rx="11" fill="#E01E1E" />
        <circle cx="326" cy="23" r="3.5" fill="#FFFFFF" className="sg-svg-pulse" />
        <text x="338" y="27" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="ui-monospace, monospace">
          02 · LIVE {countryName.toUpperCase()} STANDUP OVERLAP
        </text>

        <path d="M 554 23 L 732 23" stroke="#E01E1E" strokeWidth="2" strokeLinecap="round" className="sg-svg-dash" />
        <text x="562" y="19" fontSize="9.5" fontWeight="600" fill="#4A4A4A" fontFamily="ui-monospace, monospace">
          03 · PRs READY IN YOUR MORNING
        </text>
      </svg>
    </div>
  )
}

export function SprintRoadmapSvg({
  countryShort = "GLOBAL",
  timeline = "6–14 weeks",
}: {
  countryShort?: string
  timeline?: string
}) {
  const milestones = [
    { x: 24, num: "PHASE 01", title: "Mutual NDA & ERD", sub: "Week 1 · Scope Lock" },
    { x: 236, num: "PHASE 02", title: "Figma & Schema", sub: "Wks 2–3 · API Specs" },
    { x: 448, num: "PHASE 03", title: "Bi-Weekly Sprints", sub: "Staging + Playwright QA" },
    { x: 660, num: "PHASE 04", title: `${countryShort} Cloud Live`, sub: "100% Git IP Transfer" },
  ]

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-white via-[#FAFAF7] to-[#f8f0f0] border border-black/10 p-5 sm:p-7 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
          <span className="w-2 h-2 rounded-full bg-[#e01e1e] sg-svg-pulse" />
          Transparent 4-Stage Execution Cadence
        </span>
        <span className="text-[11px] font-mono text-[#6b6b6b]">Target Rollout: {timeline}</span>
      </div>

      <svg
        viewBox="0 0 860 150"
        width={860}
        height={150}
        style={{ width: "100%", height: "auto", aspectRatio: "860 / 150" }}
        className="block w-full h-auto select-none"
        role="img"
        aria-label="4-stage software engineering roadmap"
      >
        <line x1="80" y1="36" x2="770" y2="36" stroke="#111111" strokeOpacity="0.1" strokeWidth="3" strokeLinecap="round" />
        <line x1="80" y1="36" x2="770" y2="36" stroke="#E01E1E" strokeWidth="3" strokeLinecap="round" className="sg-svg-dash" />

        {milestones.map((m, idx) => (
          <g key={m.num}>
            <circle cx={m.x + 88} cy="36" r="14" fill="#FFFFFF" stroke="#E01E1E" strokeWidth="2.5" />
            <circle cx={m.x + 88} cy="36" r="5" fill="#E01E1E" className={idx % 2 === 0 ? "sg-svg-pulse" : ""} />
            <rect x={m.x + 2} y="65" width="176" height="76" rx="16" fill="#111111" fillOpacity="0.04" />
            <rect x={m.x} y="62" width="176" height="76" rx="16" fill="#FFFFFF" stroke="#111111" strokeOpacity="0.1" />
            <text x={m.x + 16} y="85" fontSize="9.5" fontWeight="700" fill="#E01E1E" fontFamily="ui-monospace, monospace">
              {m.num}
            </text>
            <text x={m.x + 16} y="106" fontSize="13.5" fontWeight="600" fill="#111111" fontFamily="ui-sans-serif, system-ui, sans-serif">
              {m.title}
            </text>
            <text x={m.x + 16} y="124" fontSize="10.5" fill="#6B6B6B" fontFamily="ui-sans-serif, system-ui, sans-serif">
              {m.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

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
  const uid = useId().replace(/:/g, "")
  const haloId = `sgCenterHalo_${uid}`

  return (
    <div className="sg-glass sg-glass-hover p-6 sm:p-7 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#e01e1e]">
          <span className="w-2 h-2 rounded-full bg-[#e01e1e] sg-svg-pulse" />
          {eyebrow}
        </span>
        <span className="sg-tag text-[10px]">Production Mesh</span>
      </div>

      <svg
        viewBox="0 0 420 260"
        width={420}
        height={260}
        style={{ width: "100%", height: "auto", aspectRatio: "420 / 260" }}
        className="block w-full h-auto select-none"
        role="img"
        aria-label={title}
      >
        <defs>
          <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E01E1E" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E01E1E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${haloId}_core`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF6B8B" />
            <stop offset="100%" stopColor="#E01E1E" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="130" r="108" fill={`url(#${haloId})`} />
        <circle cx="210" cy="130" r="92" fill="none" stroke="#E01E1E" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="4 6" className="sg-svg-spin-slow" />
        <circle cx="210" cy="130" r="58" fill="none" stroke="#E01E1E" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="5 5" className="sg-svg-dash" />

        <line x1="210" y1="130" x2="72" y2="48" stroke="#E01E1E" strokeOpacity="0.38" strokeWidth="1.8" className="sg-svg-dash" />
        <line x1="210" y1="130" x2="348" y2="48" stroke="#E01E1E" strokeOpacity="0.38" strokeWidth="1.8" className="sg-svg-dash" />
        <line x1="210" y1="130" x2="72" y2="212" stroke="#F43F5E" strokeOpacity="0.3" strokeWidth="1.8" className="sg-svg-dash" />
        <line x1="210" y1="130" x2="348" y2="212" stroke="#F43F5E" strokeOpacity="0.3" strokeWidth="1.8" className="sg-svg-dash" />

        <circle cx="210" cy="130" r="32" fill={`url(#${haloId}_core)`} />
        <circle cx="210" cy="130" r="37" fill="none" stroke="#E01E1E" strokeOpacity="0.35" strokeWidth="1.5" className="sg-svg-pulse" />
        <text x="210" y="127" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="ui-monospace, monospace">
          SANTOGE
        </text>
        <text x="210" y="141" textAnchor="middle" fontSize="8.5" fill="#FFE4E6" fontFamily="ui-monospace, monospace">
          80+ CORE
        </text>

        {[
          { x: 10, y: 20, label: nodes[0] || "Custom Software", dot: "#E01E1E" },
          { x: 266, y: 20, label: nodes[1] || "Private AI / RAG", dot: "#E01E1E" },
          { x: 10, y: 196, label: nodes[2] || "Cloud & DevOps", dot: "#16A34A" },
          { x: 266, y: 196, label: nodes[3] || "Playwright QA", dot: "#16A34A" },
        ].map((n, idx) => (
          <g key={n.label} className={idx % 2 === 0 ? "sg-svg-float" : ""}>
            <rect x={n.x + 2} y={n.y + 3} width="144" height="44" rx="13" fill="#E01E1E" fillOpacity="0.04" />
            <rect x={n.x} y={n.y} width="144" height="44" rx="13" fill="#FFFFFF" stroke="#E01E1E" strokeOpacity="0.16" />
            <circle cx={n.x + 18} cy={n.y + 22} r="4" fill={n.dot} className="sg-svg-pulse" />
            <text x={n.x + 30} y={n.y + 26} fontSize="10.5" fontWeight="600" fill="#1F2937" fontFamily="ui-sans-serif, system-ui, sans-serif">
              {n.label.slice(0, 18)}
            </text>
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

export function StudioSvgConstellationBanner() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-6" aria-hidden="true">
      <div className="rounded-2xl bg-white/90 border border-black/10 px-5 py-4">
        <svg
          viewBox="0 0 1120 52"
          width={1120}
          height={52}
          style={{ width: "100%", height: "auto", aspectRatio: "1120 / 52" }}
          className="block w-full h-auto select-none"
        >
          <line x1="80" y1="26" x2="1040" y2="26" stroke="#111111" strokeOpacity="0.1" strokeWidth="2" />
          <line x1="80" y1="26" x2="1040" y2="26" stroke="#E01E1E" strokeOpacity="0.6" strokeWidth="2" className="sg-svg-dash" />
          {[
            { x: 90, label: "US · EST / PST" },
            { x: 270, label: "UK · GMT / BST" },
            { x: 455, label: "UAE · GST" },
            { x: 640, label: "CA · EST / MST" },
            { x: 825, label: "AU · AEST" },
            { x: 1015, label: "80+ INDIA HUB" },
          ].map((hub, idx) => (
            <g key={hub.label}>
              <rect
                x={hub.x - 68}
                y="10"
                width="136"
                height="32"
                rx="16"
                fill={idx === 5 ? "#E01E1E" : "#FFFFFF"}
                stroke={idx === 5 ? "#E01E1E" : "#111111"}
                strokeOpacity={idx === 5 ? "1" : "0.1"}
              />
              <circle cx={hub.x - 50} cy="26" r="3.5" fill={idx === 5 ? "#FFFFFF" : "#E01E1E"} className="sg-svg-pulse" />
              <text
                x={hub.x + 8}
                y="30"
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill={idx === 5 ? "#FFFFFF" : "#1F2937"}
                fontFamily="ui-monospace, monospace"
              >
                {hub.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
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
  const uid = useId().replace(/:/g, "")
  const lineId = `sgAnnoGrad_${uid}`

  return (
    <section className="sg-glass p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#e01e1e]">
            <span className="w-2 h-2 rounded-full bg-[#e01e1e] sg-svg-pulse" />
            {eyebrow}
          </span>
          <h3 className="text-lg sm:text-xl font-semibold text-[#111111]">{title}</h3>
        </div>
        <span className="sg-tag text-[10px]">Annotated Callouts · 01–04</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 rounded-2xl bg-[#FAFAF7] border border-black/10 p-4 sm:p-5">
          <svg
            viewBox="0 0 720 250"
            width={720}
            height={250}
            style={{ width: "100%", height: "auto", aspectRatio: "720 / 250" }}
            className="block w-full h-auto select-none"
            role="img"
            aria-label={title}
          >
            <defs>
              <linearGradient id={lineId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E01E1E" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FF8FA3" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id={`${lineId}_core`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E01E1E" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
            </defs>

            {/* Blueprint subtle frame */}
            <rect x="10" y="10" width="700" height="230" rx="18" fill="#FFFFFF" stroke="#E01E1E" strokeOpacity="0.12" />
            <circle cx="360" cy="125" r="76" fill="none" stroke="#E01E1E" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="4 6" className="sg-svg-spin-slow" />

            {/* Annotated leader connectors */}
            <path d="M 248 64 L 315 95" stroke={`url(#${lineId})`} strokeWidth="1.8" className="sg-svg-dash" />
            <path d="M 472 64 L 405 95" stroke={`url(#${lineId})`} strokeWidth="1.8" className="sg-svg-dash" />
            <path d="M 248 186 L 315 155" stroke={`url(#${lineId})`} strokeWidth="1.8" className="sg-svg-dash" />
            <path d="M 472 186 L 405 155" stroke={`url(#${lineId})`} strokeWidth="1.8" className="sg-svg-dash" />

            {/* Central Core Engine */}
            <rect x="302" y="88" width="116" height="74" rx="16" fill={`url(#${lineId}_core)`} />
            <circle cx="360" cy="109" r="5" fill="#FFFFFF" className="sg-svg-pulse" />
            <text x="360" y="129" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF" fontFamily="ui-monospace, monospace">
              PRODUCTION
            </text>
            <text x="360" y="145" textAnchor="middle" fontSize="9.5" fill="#FFE4E6" fontFamily="ui-monospace, monospace">
              100% IP CORE
            </text>

            {/* 4 Annotated Callout Boxes */}
            {[
              { x: 24, y: 24, num: "01", title: "Presentation & SSO", sub: layers[0] || "Next.js + RBAC" },
              { x: 468, y: 24, num: "02", title: "Service & AI Mesh", sub: layers[1] || "FastAPI / MCP Tools" },
              { x: 24, y: 158, num: "03", title: "Data & Isolation", sub: layers[2] || "PostgreSQL RLS" },
              { x: 468, y: 158, num: "04", title: "QA & Cloud Gate", sub: layers[3] || "Playwright + VPC" },
            ].map((c, idx) => (
              <g key={c.num} className={idx % 2 === 0 ? "sg-svg-float" : ""}>
                <rect x={c.x + 2} y={c.y + 3} width="228" height="64" rx="14" fill="#E01E1E" fillOpacity="0.04" />
                <rect x={c.x} y={c.y} width="228" height="64" rx="14" fill="#FFFFFF" stroke="#E01E1E" strokeOpacity="0.16" />
                <circle cx={c.x + 22} cy={c.y + 22} r="10" fill="#E01E1E" fillOpacity="0.1" />
                <text x={c.x + 22} y={c.y + 26} textAnchor="middle" fontSize="10" fontWeight="700" fill="#E01E1E" fontFamily="ui-monospace, monospace">
                  {c.num}
                </text>
                <text x={c.x + 40} y={c.y + 25} fontSize="11.5" fontWeight="600" fill="#1F2937" fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {c.title}
                </text>
                <text x={c.x + 16} y={c.y + 47} fontSize="10.5" fill="#6B7280" fontFamily="ui-monospace, monospace">
                  {c.sub.slice(0, 28)}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#FAFAF7] via-white to-[#FFF5F6] border border-[#E01E1E]/15 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#e01e1e] uppercase">Visual Schematic</span>
            <span className="text-[#6b6b6b]">UK + India 80+</span>
          </div>
          <div className="flex items-center justify-center py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              className="w-full max-h-[165px] object-contain sg-svg-hero-img"
              loading="lazy"
            />
          </div>
          <p className="text-xs text-[#4a4a4a] leading-relaxed">
            Every system delivers clean Git repositories, automated Playwright coverage, and mutual NDA governance from Day 1.
          </p>
        </div>
      </div>
    </section>
  )
}
