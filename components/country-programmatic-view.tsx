import type React from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Globe2,
  Layers,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import HeroAuditWidget from "@/components/hero-audit-widget"
import FaqSection from "@/components/faq-section"
import { Scene } from "@/components/scenes"
import {
  ArchitecturePipelineSvg,
  ConversionCostRadialSvg,
  SprintRoadmapSvg,
} from "@/components/animated-visuals"
import { COUNTRY_CONFIGS, type CountryCode, type CountryProgrammaticPage, getCountryPageBySlug, getCountryPages } from "@/lib/global-seo-data"
import { sceneFor, themeFor } from "@/lib/page-theme"

const HERO_CLASS = ["sg-hero--deep", "sg-hero--light", "sg-hero--split"] as const

/** split the H1 so the subject tail renders as animated gradient text */
function splitHeadline(h1: string): [string, string] {
  const m = h1.match(/^(.*?)(\s(?:for|in|across|with)\s.*)$/i)
  if (m && m[1].length > 12) return [m[1], m[2]]
  const words = h1.split(" ")
  const cut = Math.max(1, words.length - 3)
  return [words.slice(0, cut).join(" "), " " + words.slice(cut).join(" ")]
}

function SectionHead({
  num,
  eyebrow,
  title,
  light = false,
  aside,
}: {
  num: string
  eyebrow: string
  title: React.ReactNode
  light?: boolean
  aside?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div className="sg-sec-head">
        <span className="sg-sec-num" aria-hidden="true">
          {num}
        </span>
        <div className="space-y-2 pb-1">
          <StudioEyebrow>{eyebrow}</StudioEyebrow>
          <h2 className={`text-2xl sm:text-3xl font-semibold max-w-3xl ${light ? "text-white" : ""}`}>{title}</h2>
        </div>
      </div>
      {aside}
    </div>
  )
}

export default function CountryProgrammaticView({
  code,
  slug,
  initialPage,
}: {
  code: CountryCode
  slug: string
  initialPage?: CountryProgrammaticPage
}) {
  const cfg = COUNTRY_CONFIGS[code]
  const page = initialPage || getCountryPageBySlug(code, slug)

  if (!page) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">{cfg.name} engineering page not found</h1>
          <Link href={`/${code}`} className="sg-pill-btn">
            Explore All {cfg.name} Solutions
          </Link>
        </div>
      </StudioPage>
    )
  }

  const seed = `/${code}/${page.slug}`
  const theme = themeFor(seed)
  const scene = sceneFor(page.slug, page.matrix)
  const heroClass = HERO_CLASS[theme.heroVariant]
  const deepHero = theme.heroVariant === 0
  const [h1Lead, h1Tail] = splitHeadline(page.h1)

  const allCountryPages = getCountryPages(code)
  const related = page.relatedSlugs
    .map((s) => allCountryPages.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"
  const marqueeItems = [...page.localComplianceLaws, ...page.caseBlueprint.stack, ...cfg.complianceBodies]
  const featuredTier = Math.min(1, page.pricingRows.length - 1)

  /* ───────────── sections (order adapts to the page's intent) ───────────── */
  const sections: Record<string, (n: string) => React.ReactNode> = {
    audit: (n) => (
      <section id="audit-visuals" key="audit" className="space-y-8 scroll-mt-28">
        <SectionHead num={n} eyebrow="Free 48h audit & delivery model" title={<>How we de-risk your {page.badge} build</>} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <HeroAuditWidget countryName={cfg.name} topic={page.badge} />
          </div>
          <div className="lg:col-span-5 sg-glass p-6 sm:p-7 space-y-4">
            <span className="sg-mono block">What the audit covers</span>
            <ul className="space-y-3">
              {[
                ["Code & architecture", "Dependency, schema and module boundary review"],
                ["Performance", "Core Web Vitals, API latency and query hotspots"],
                ["Security & compliance", page.localComplianceLaws[0] || cfg.complianceBodies[0]],
                [`${cfg.timezoneLabel} delivery plan`, cfg.overlapWindow],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                  <span className="text-sm leading-snug">
                    <strong className="block text-[#111111] font-semibold">{t}</strong>
                    <span className="text-[#5a5766]">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ArchitecturePipelineSvg
          countryShort={cfg.shortName}
          cloudRegion={cfg.cloudRegion}
          compliance={page.localComplianceLaws[0] || cfg.complianceBodies[0]}
          stack={page.caseBlueprint.stack}
        />
      </section>
    ),

    pricing: (n) => (
      <section id="compliance-pricing" key="pricing" className="sg-band-soft p-6 sm:p-10 space-y-8 scroll-mt-28">
        <SectionHead
          num={n}
          eyebrow={`2026 ${cfg.currencyCode} pricing tiers`}
          title={
            <>
              {cfg.name} project cost, <span className="sg-grad-text">tier by tier</span>
            </>
          }
          aside={
            <span className="sg-tag sg-tag-accent">
              <Wallet className="w-3.5 h-3.5" /> {page.priceRangeLocal}
            </span>
          }
        />
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${page.pricingRows.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-4`}>
          {page.pricingRows.map((row, i) => (
            <article key={row.tier} className={`sg-tier flex flex-col gap-3 ${i === featuredTier ? "is-featured" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-mono uppercase tracking-wider sg-muted text-[#6b6b6b]">Tier 0{i + 1}</span>
                {i === featuredTier && (
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-white">Most chosen</span>
                )}
              </div>
              <h3 className="text-lg font-semibold leading-snug">{row.tier}</h3>
              <p className="sg-price">{row.localCost}</p>
              <p className="text-sm text-[#4a4a4a] sg-muted leading-relaxed flex-1">{row.scope}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono sg-muted text-[#6b6b6b]">
                <Clock className="w-3.5 h-3.5" /> {row.duration}
              </span>
            </article>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <span className="sg-icon-chip">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold">Built around {cfg.shortName} legal &amp; security law</h3>
            </div>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">{cfg.legalFraming}</p>
            <div className="text-xs font-mono text-[#4a4a4a]">Target cloud region · {cfg.cloudRegion}</div>
          </div>
          <ul className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {page.localComplianceLaws.map((law) => (
              <li key={law} className="flex items-start gap-2 text-sm p-3 rounded-2xl bg-white shadow-[inset_0_0_0_1px_rgba(17,17,17,0.06)]">
                <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                <span>{law}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),

    salary: (n) => (
      <section id="salary-benchmark" key="salary" className="sg-band-deep p-6 sm:p-10 space-y-7 scroll-mt-28">
        <div className="sg-hero-mesh" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <SectionHead
              num={n}
              light
              eyebrow={`${cfg.shortName} compensation vs dedicated pod`}
              title={<>Why {cfg.name} CTOs pair local leadership with our 80+ in-house bench</>}
            />
          </div>
          <div className="lg:col-span-4">
            <ConversionCostRadialSvg currencyCode={cfg.currencyCode} savingsLabel={(cfg.salaryBenchmark[0]?.savingsPercent || "60% lower") + " vs onshore"} />
          </div>
        </div>
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.04]">
          <table className="sg-table w-full text-left text-xs sm:text-sm border-collapse min-w-[660px]">
            <thead>
              <tr className="text-[11px] font-mono uppercase tracking-wider">
                <th className="py-3.5 px-5">Engineering role</th>
                <th className="py-3.5 px-5">{cfg.name} onshore loaded</th>
                <th className="py-3.5 px-5">{cfg.shortName} monthly</th>
                <th className="py-3.5 px-5">SantoGe dedicated</th>
                <th className="py-3.5 px-5">Efficiency</th>
              </tr>
            </thead>
            <tbody>
              {cfg.salaryBenchmark.map((b) => (
                <tr key={b.role} className="border-t transition-colors">
                  <td className="py-4 px-5 font-semibold">{b.role}</td>
                  <td className="py-4 px-5 text-white/70 whitespace-nowrap">{b.localOnshoreAnnual}</td>
                  <td className="py-4 px-5 font-mono text-white/70 whitespace-nowrap">{b.localMonthlyApprox}</td>
                  <td className="py-4 px-5 font-mono font-semibold whitespace-nowrap" style={{ color: "var(--accent-3)" }}>
                    {b.santogeMonthly}
                  </td>
                  <td className="py-4 px-5 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: "rgb(var(--accent-2-rgb) / 0.22)" }}>
                      {b.savingsPercent}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] sg-muted">Indicative 2026 compensation benchmarks vs UK-contracted dedicated permanent engineering pods.</p>
      </section>
    ),

    roadmap: (n) => (
      <section id="sprint-roadmap" key="roadmap" className="scroll-mt-28 space-y-6">
        <SectionHead num={n} eyebrow="Execution cadence" title={<>From NDA to {cfg.shortName} go-live in {page.timeline}</>} />
        <SprintRoadmapSvg countryShort={cfg.shortName} timeline={page.timeline} />
      </section>
    ),

    shift: (n) => (
      <section key="shift" className="space-y-6">
        <SectionHead num={n} eyebrow="Before → after" title={<>What changes when {cfg.name} teams switch to SantoGe</>} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 relative">
          <div className="sg-glass p-7 sm:p-9 space-y-5" style={{ background: "rgba(250,249,252,0.9)" }}>
            <div className="flex items-center gap-3">
              <span className="sg-icon-chip muted">
                <ShieldAlert className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#55525f]">Today&apos;s bottlenecks</h3>
            </div>
            <ul className="space-y-3">
              {page.painPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-[#5a5766] leading-relaxed">
                  <X className="w-4 h-4 shrink-0 mt-0.5 text-[#a19dad]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:grid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white place-items-center shadow-xl">
            <ArrowRight className="w-5 h-5 text-[#e01e1e]" />
          </div>
          <div className="sg-glass p-7 sm:p-9 space-y-5" style={{ background: "linear-gradient(160deg, #fff, var(--soft))" }}>
            <div className="flex items-center gap-3">
              <span className="sg-icon-chip">
                <Sparkles className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold">Shipped into your repositories</h3>
            </div>
            <ul className="space-y-3">
              {page.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-[#2f2d38] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    ),

    blueprint: (n) => (
      <section id="case-blueprint" key="blueprint" className="space-y-6 scroll-mt-28">
        <SectionHead num={n} eyebrow="Reference architecture blueprint" title={page.caseBlueprint.title} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["Experience layer", page.caseBlueprint.stack[0] || "Edge UI & SSO"],
            ["Service & AI layer", page.caseBlueprint.stack[1] || "Domain API mesh"],
            ["Data layer", page.caseBlueprint.stack[2] || "Encrypted cloud data"],
            ["Quality & cloud", page.caseBlueprint.stack[3] || "CI/CD & compliance"],
          ].map(([layer, tech], i) => (
            <div key={layer} className="sg-step space-y-3">
              <div className="sg-step-dot">{String(i + 1).padStart(2, "0")}</div>
              <span className="sg-mono block">{layer}</span>
              <p className="text-base font-semibold leading-snug">{tech}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-[#3a3a3a]">
          <div className="sg-glass p-6 space-y-2">
            <div className="flex items-center gap-3">
              <span className="sg-icon-chip alt">
                <ShieldAlert className="w-4 h-4" />
              </span>
              <strong className="text-[#111111]">Problem &amp; domain constraints</strong>
            </div>
            <p className="leading-relaxed">{page.caseBlueprint.problem}</p>
          </div>
          <div className="sg-glass p-6 space-y-2">
            <div className="flex items-center gap-3">
              <span className="sg-icon-chip">
                <Layers className="w-4 h-4" />
              </span>
              <strong className="text-[#111111]">Cloud &amp; engineering architecture</strong>
            </div>
            <p className="leading-relaxed">{page.caseBlueprint.architecture}</p>
          </div>
        </div>
      </section>
    ),
  }

  const ORDER: Record<CountryProgrammaticPage["matrix"], string[]> = {
    "cost-pricing": ["pricing", "salary", "audit", "roadmap", "shift", "blueprint"],
    "compliance-industry": ["shift", "pricing", "audit", "blueprint", "salary", "roadmap"],
    "migration-rescue": ["shift", "audit", "roadmap", "pricing", "blueprint", "salary"],
    "city-hub": ["audit", "pricing", "salary", "shift", "roadmap", "blueprint"],
    flagship: ["audit", "pricing", "salary", "roadmap", "shift", "blueprint"],
  }
  const order = ORDER[page.matrix] || ORDER.flagship
  const calcAfter = order.indexOf("salary")

  return (
    <StudioPage watermark={`${cfg.shortName} HUB`} themeSeed={seed}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-16">
        {/* ───────────── HERO ───────────── */}
        <div className="space-y-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono px-2">
            <Link href={`/${code}`} className="hover:text-[#e01e1e]">
              {cfg.name} Software Hub
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#111111]">{page.badge}</span>
          </nav>

          <header className={`sg-hero ${heroClass}`}>
            <div className="sg-hero-mesh" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <StudioEyebrow>{page.badge}</StudioEyebrow>
                  <span className={`sg-tag ${deepHero ? "" : "sg-tag-accent"}`} style={deepHero ? { background: "rgba(255,255,255,0.1)", color: "#fff", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.2)" } : undefined}>
                    UK-registered · 80+ in-house
                  </span>
                </div>
                <h1 className="text-[34px] sm:text-5xl lg:text-[58px] font-semibold leading-[1.02] tracking-tight">
                  {h1Lead}
                  <span className="sg-grad-text">{h1Tail}</span>
                </h1>
                <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${deepHero ? "sg-hero-muted" : "text-[#45424f]"}`}>{page.answerFirst}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { val: "80+", label: "Permanent staff" },
                    { val: "100%", label: "Git IP yours" },
                    { val: "48h", label: "Free audit" },
                    { val: cfg.currencyCode, label: "Direct billing" },
                  ].map((s) => (
                    <div key={s.label} className="sg-stat">
                      <strong className="sg-tabular">{s.val}</strong>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href="#build-price-calculator" className="sg-pill-btn">
                    Build &amp; price in {cfg.currencyCode} <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="sg-pill-btn-outline">
                    <Calendar className="w-4 h-4" /> Book {cfg.timezoneLabel} call
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="sg-hero-art">
                  <Scene kind={scene} uid={`hero${theme.index}`} symbol={cfg.currencySymbol} tag={cfg.shortName} title={`${page.badge} illustration`} />
                </div>
                <div className="sg-hero-chip hidden sm:inline-flex -left-3 sm:-left-6 top-6">
                  <Wallet className="w-4 h-4 text-[#e01e1e]" />
                  <span>
                    <b>BUDGET</b>
                    <br />
                    {page.priceRangeLocal}
                  </span>
                </div>
                <div className="sg-hero-chip hidden sm:inline-flex -right-2 sm:-right-4 bottom-6" style={{ animationDelay: "-3s" }}>
                  <Clock className="w-4 h-4 text-[#e01e1e]" />
                  <span>
                    <b>TIMELINE</b>
                    <br />
                    {page.timeline}
                  </span>
                </div>
              </div>
            </div>
          </header>

          <nav aria-label="Page sections" className="sg-quicknav justify-center">
            <a href="#get-quote">Free quote</a>
            <a href="#audit-visuals">48h audit</a>
            <a href="#compliance-pricing">{cfg.currencyCode} pricing</a>
            <a href="#salary-benchmark">Benchmarks</a>
            <a href="#build-price-calculator">Calculator</a>
            <a href="#sprint-roadmap">Roadmap</a>
            <a href="#case-blueprint">Blueprint</a>
            <a href="#page-faqs">FAQs</a>
          </nav>
        </div>

        {/* ───────────── QUOTE + KEY SPECS ───────────── */}
        <section id="get-quote" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-28">
          <div className="lg:col-span-7 space-y-4">
            <StudioEyebrow>{cfg.shortName} engagement at a glance</StudioEyebrow>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Wallet, label: `${cfg.currencyCode} investment`, val: page.priceRangeLocal, cls: "" },
                { icon: Clock, label: "Delivery timeline", val: page.timeline, cls: "alt" },
                { icon: Globe2, label: `${cfg.timezoneLabel} overlap`, val: cfg.overlapWindow, cls: "" },
              ].map((s) => (
                <div key={s.label} className="sg-glass sg-glass-hover p-5 space-y-3">
                  <span className={`sg-icon-chip ${s.cls}`}>
                    <s.icon className="w-5 h-5" />
                  </span>
                  <span className="sg-mono block">{s.label}</span>
                  <p className="text-sm font-semibold leading-snug">{s.val}</p>
                </div>
              ))}
            </div>
            <div className="sg-marquee py-1" aria-label="Compliance and technology coverage">
              <div className="sg-marquee-track">
                {[...marqueeItems, ...marqueeItems].map((m, i) => (
                  <span key={`${m}-${i}`} className={`sg-tag whitespace-nowrap ${i % 3 === 0 ? "sg-tag-accent" : ""}`}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:row-span-2">
            <MultiStepEnquiryForm compact formId={`${code}_hero_${page.slug}`} sourceLabel={`${code}_${page.slug}`} />
          </div>
        </section>
        <div className="-mt-6 [&>section]:mb-0">
          <TrustStrip />
        </div>

        {/* ───────────── ADAPTIVE SECTIONS ───────────── */}
        {order.map((key, i) => (
          <div key={key} className="space-y-16">
            {sections[key](String(i + 1).padStart(2, "0"))}
            {i === calcAfter && <GlobalCostCalculatorWidget defaultCountry={code} contextLabel={page.badge} />}
          </div>
        ))}

        {/* ───────────── RELATED ───────────── */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <StudioEyebrow>Related {cfg.name} &amp; global resources</StudioEyebrow>
              <h2 className="text-2xl sm:text-3xl font-semibold">Keep exploring {cfg.currencyCode} solutions</h2>
            </div>
            <Link href={`/${code}`} className="sg-tag sg-tag-accent hover:opacity-80">
              Browse all {allCountryPages.length} {cfg.shortName} pages <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((rel, i) => (
              <Link key={rel.slug} href={`/${code}/${rel.slug}`} className="sg-link-card group">
                <div className="flex items-center justify-between">
                  <span className={`sg-icon-chip ${i % 2 ? "alt" : ""}`} style={{ width: 36, height: 36, borderRadius: 12 }}>
                    <Layers className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#9a97a6] group-hover:text-[#e01e1e] transition-colors" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wide text-[#e01e1e]">{rel.badge}</span>
                <strong className="text-base leading-snug">{rel.h1}</strong>
                <span className="text-xs font-mono text-[#6b6b6b]">{rel.priceRangeLocal}</span>
              </Link>
            ))}
            <Link href="/reports/global-it-outsourcing-cost-index-2026" className="sg-link-card group">
              <span className="sg-icon-chip" style={{ width: 36, height: 36, borderRadius: 12 }}>
                <Globe2 className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wide text-[#e01e1e]">2026 global benchmark</span>
              <strong className="text-base leading-snug">Global IT Outsourcing Cost Index: US vs UK vs UAE vs India</strong>
              <span className="text-xs font-mono text-[#6b6b6b]">Read the report →</span>
            </Link>
            <Link href="/tools" className="sg-link-card group">
              <span className="sg-icon-chip alt" style={{ width: 36, height: 36, borderRadius: 12 }}>
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wide text-[#e01e1e]">Free engineering tools</span>
              <strong className="text-base leading-snug">JSON-LD generator, AWS vs Azure &amp; compliance checklists</strong>
              <span className="text-xs font-mono text-[#6b6b6b]">Launch tools →</span>
            </Link>
          </div>
        </section>

        <div id="page-faqs" className="scroll-mt-28">
          <FaqSection items={page.faqs} heading={`FAQs: ${page.badge}`} />
        </div>

        {/* ───────────── CLOSING CTA ───────────── */}
        <section className="sg-band-deep p-8 sm:p-12">
          <div className="sg-hero-mesh" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-white/80">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--accent-3)" }} />
                Ready to execute · {cfg.name} engineering desk
              </span>
              <h2 className="text-3xl sm:text-5xl font-semibold leading-[1.05]">
                Launch your <span style={{ color: "var(--accent-3)" }}>{page.badge}</span> build under mutual NDA
              </h2>
              <p className="text-sm sm:text-base sg-muted leading-relaxed max-w-xl">
                Skip agency markups and lock predictable {cfg.currencyCode} milestones ({page.priceRangeLocal}) with 80+ in-house developers, AI engineers &amp; Playwright QA.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="sg-pill-btn text-sm">
                  Book {cfg.timezoneLabel} call <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/917708807942?text=${encodeURIComponent(`Hi SantoGe ${cfg.name} Desk, let's scope ${page.h1}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp now
                </a>
              </div>
            </div>
            <ul className="lg:col-span-5 space-y-3">
              {[
                ["Mutual NDA before discovery", "Signed before any code or data is shared"],
                ["100% IP & Git ownership", "Every commit lands in your repositories"],
                [`Fixed ${cfg.currencyCode} milestones`, page.priceRangeLocal],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.06] border border-white/10">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--accent-3)" }} />
                  <span className="text-sm">
                    <strong className="block font-semibold">{t}</strong>
                    <span className="sg-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <MultiStepEnquiryForm formId={`${code}_bottom_${page.slug}`} sourceLabel={`${code}_bottom_${page.slug}`} />
      </div>
    </StudioPage>
  )
}
