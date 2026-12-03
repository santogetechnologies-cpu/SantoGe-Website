import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle2, Globe2, Layers, MessageCircle, ShieldAlert, ShieldCheck } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import HeroAuditWidget from "@/components/hero-audit-widget"
import FaqSection from "@/components/faq-section"
import {
  AnnotatedBlueprintSvg,
  ArchitecturePipelineSvg,
  ConversionCostRadialSvg,
  HeroOrbitalVisualSvg,
  LiveOverlapTimelineSvg,
  SprintRoadmapSvg,
} from "@/components/animated-visuals"
import { COUNTRY_CONFIGS, type CountryCode, type CountryProgrammaticPage, getCountryPageBySlug, getCountryPages } from "@/lib/global-seo-data"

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

  const allCountryPages = getCountryPages(code)
  const related = page.relatedSlugs
    .map((s) => allCountryPages.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  const matrixIllustration =
    page.matrix === "migration-rescue"
      ? "/images/blog-transformation.svg"
      : page.slug.includes("ai") || page.slug.includes("rag") || page.slug.includes("mcp")
        ? "/images/blog-ai-automation.svg"
        : page.slug.includes("erp") || page.slug.includes("ecommerce") || page.slug.includes("shopify") || page.slug.includes("magento")
          ? "/images/case-ecommerce.svg"
          : page.matrix === "cost-pricing"
            ? "/images/blog-business-analytics.svg"
            : "/images/blog-software-collaboration.svg"

  return (
    <StudioPage watermark={`${cfg.shortName} HUB`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono">
          <Link href={`/${code}`} className="hover:text-[#e01e1e]">
            {cfg.name} Software Hub
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111]">{page.badge}</span>
        </nav>

        {/* Balanced Split Hero: Executive Copy Left + Instant Enquiry Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start sg-hero-spotlight">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <StudioEyebrow>{page.badge}</StudioEyebrow>
              <span className="sg-tag sg-tag-accent">UK-Registered · 80+ In-House Staff</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.04] tracking-tight">{page.h1}</h1>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed shadow-sm">
              <strong className="text-[#111111] block mb-1">
                {cfg.shortName} Executive Summary ({cfg.currencyCode})
              </strong>
              {page.answerFirst}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { val: "80+", label: "Permanent Staff" },
                { val: "100%", label: "Git IP Ownership" },
                { val: "48h", label: "Free Tech Audit" },
                { val: cfg.currencyCode, label: "Direct Billing" },
              ].map((stat) => (
                <div key={stat.label} className="p-3 rounded-2xl bg-white border border-black/10 text-center">
                  <strong className="block text-base sm:text-lg font-semibold text-[#e01e1e] sg-tabular">{stat.val}</strong>
                  <span className="text-[11px] font-mono text-[#6b6b6b]">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a href="#build-price-calculator" className="sg-pill-btn">
                Build &amp; Price in {cfg.currencyCode} <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sg-pill-btn-outline"
              >
                <Calendar className="w-4 h-4 text-[#e01e1e]" /> Book {cfg.timezoneLabel} Call
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MultiStepEnquiryForm compact formId={`${code}_hero_${page.slug}`} sourceLabel={`${code}_${page.slug}`} />
          </div>
        </div>

        {/* Fast Buyer Section Jump Bar */}
        <nav aria-label="Page sections" className="sg-quicknav">
          <a href="#audit-visuals">48h Audit &amp; Architecture</a>
          <a href="#compliance-pricing">{cfg.currencyCode} Pricing &amp; Laws</a>
          <a href="#salary-benchmark">Cost Benchmarks</a>
          <a href="#build-price-calculator">Interactive Calculator</a>
          <a href="#sprint-roadmap">4-Stage Roadmap</a>
          <a href="#case-blueprint">Blueprint</a>
          <a href="#page-faqs">FAQs</a>
        </nav>

        {/* Country Key Specs */}
        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10">
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">{cfg.currencyCode} Investment Range</span>
            <p className="text-sm font-semibold sg-tabular">{page.priceRangeLocal}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Delivery Timeline</span>
            <p className="text-sm font-semibold">{page.timeline}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">{cfg.timezoneLabel} Live Overlap</span>
            <p className="text-sm font-semibold">{cfg.overlapWindow}</p>
          </div>
        </div>

        <TrustStrip />

        {/* Structured Visual Showcase: Free 48h Audit + Animated Engineering SVGs */}
        <section id="audit-visuals" className="space-y-6 scroll-mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <HeroAuditWidget countryName={cfg.name} topic={page.badge} />
              <LiveOverlapTimelineSvg countryName={cfg.shortName} overlapWindow={cfg.overlapWindow} />
            </div>
            <div className="lg:col-span-5 sg-glass sg-glass-hover p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="sg-mono text-[#e01e1e]">Engineering Visual Blueprint</span>
                <span className="sg-tag text-[10px]">{cfg.shortName} · {cfg.currencyCode}</span>
              </div>
              <div className="relative rounded-2xl bg-[#FAFAF7] border border-black/5 p-4 flex items-center justify-center min-h-[190px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={matrixIllustration}
                  alt={`${page.badge} software architecture illustration`}
                  className="w-full max-h-[180px] object-contain sg-svg-hero-img"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-[#4a4a4a] leading-relaxed">
                Architected around <strong>{cfg.cloudRegion.split("/")[0].trim()}</strong> with automated Playwright QA and Day-1 Git IP ownership.
              </p>
            </div>
          </div>

          <ArchitecturePipelineSvg
            countryShort={cfg.shortName}
            cloudRegion={cfg.cloudRegion}
            compliance={page.localComplianceLaws[0] || cfg.complianceBodies[0]}
            stack={page.caseBlueprint.stack}
          />
        </section>

        {/* Orbital Mesh + Country Compliance + Local Pricing Table */}
        <div id="compliance-pricing" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-28">
          <div className="lg:col-span-5 space-y-6">
            <div className="sg-glass sg-glass-hover p-7 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 sg-mono text-[#e01e1e]">
                <ShieldCheck className="w-4 h-4" /> {cfg.name} Compliance &amp; Residency
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold">Built around {cfg.shortName} legal &amp; security laws</h2>
              <p className="text-xs sm:text-sm text-[#4a4a4a] leading-relaxed">{cfg.legalFraming}</p>
              <ul className="space-y-2.5 pt-1">
                {page.localComplianceLaws.map((law) => (
                  <li key={law} className="flex items-start gap-2.5 text-sm text-[#111111]">
                    <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                    <span>{law}</span>
                  </li>
                ))}
              </ul>
              <div className="p-3.5 rounded-xl bg-black/[0.04] border border-black/10 text-xs font-mono">
                Target Cloud Region: {cfg.cloudRegion}
              </div>
            </div>

            <HeroOrbitalVisualSvg
              eyebrow={`${cfg.shortName} Dedicated Bench`}
              title={`${page.badge} Capabilities`}
              nodes={page.caseBlueprint.stack.slice(0, 4)}
              footerLeft={cfg.currencyCode}
              footerRight={page.timeline}
            />
          </div>

          <div className="lg:col-span-7 sg-glass p-7 sm:p-9 space-y-5">
            <div className="flex items-center gap-2 sg-mono text-[#e01e1e]">
              <Globe2 className="w-4 h-4" /> 2026 Local {cfg.currencyCode} Pricing Tiers
            </div>
            <h2 className="text-2xl font-semibold">{cfg.name} Project Cost Table ({cfg.currencyCode})</h2>
            <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white/85">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-black/10 bg-[#111111]/[0.03] text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                    <th className="py-3 px-4">Engagement Model</th>
                    <th className="py-3 px-4">Included Scope</th>
                    <th className="py-3 px-4">Estimated {cfg.currencyCode}</th>
                    <th className="py-3 px-4">Timeline</th>
                  </tr>
                </thead>
                <tbody>
                  {page.pricingRows.map((row) => (
                    <tr key={row.tier} className="border-b border-black/10 last:border-b-0 hover:bg-black/[0.02] transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-[#111111]">{row.tier}</td>
                      <td className="py-3.5 px-4 text-[#4a4a4a]">{row.scope}</td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#e01e1e] whitespace-nowrap">{row.localCost}</td>
                      <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Regional Tech Salary Benchmark Comparison (40%+ Unique Regional Data) */}
        <section id="salary-benchmark" className="sg-glass p-7 sm:p-10 space-y-6 scroll-mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 space-y-2">
              <StudioEyebrow>{cfg.shortName} Tech Compensation vs. Dedicated Delivery Pod</StudioEyebrow>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                Why {cfg.name} CTOs Pair Local Leadership with SantoGe&apos;s 80+ In-House Bench
              </h2>
            </div>
            <div className="lg:col-span-4">
              <ConversionCostRadialSvg
                currencyCode={cfg.currencyCode}
                savingsLabel={(cfg.salaryBenchmark[0]?.savingsPercent || "60% lower") + " vs Onshore"}
              />
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white/85">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-black/10 bg-[#111111]/[0.03] text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                  <th className="py-3 px-4">Engineering Role</th>
                  <th className="py-3 px-4">{cfg.name} Onshore Loaded Salary</th>
                  <th className="py-3 px-4">{cfg.shortName} Monthly Onshore</th>
                  <th className="py-3 px-4">SantoGe Dedicated ({cfg.currencyCode})</th>
                  <th className="py-3 px-4">Capital Efficiency</th>
                </tr>
              </thead>
              <tbody>
                {cfg.salaryBenchmark.map((b) => (
                  <tr key={b.role} className="border-b border-black/10 last:border-b-0 hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#111111]">{b.role}</td>
                    <td className="py-3.5 px-4 text-[#4a4a4a] whitespace-nowrap">{b.localOnshoreAnnual}</td>
                    <td className="py-3.5 px-4 font-mono text-[#4a4a4a] whitespace-nowrap">{b.localMonthlyApprox}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-[#e01e1e] whitespace-nowrap">{b.santogeMonthly}</td>
                    <td className="py-3.5 px-4 font-semibold whitespace-nowrap">{b.savingsPercent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-[#4a4a4a]">
            Indicative 2026 market compensation benchmarks vs. UK-contracted dedicated permanent engineering pods.
          </p>
        </section>

        {/* Interactive Build & Price Calculator (Work Email + Phone/WA Gate) */}
        <GlobalCostCalculatorWidget defaultCountry={code} contextLabel={page.badge} />

        {/* Animated 4-Stage Sprint Execution Roadmap */}
        <section id="sprint-roadmap" className="scroll-mt-28 space-y-4">
          <SprintRoadmapSvg countryShort={cfg.shortName} timeline={page.timeline} />
        </section>

        {/* Buyer Pain Points + Deliverables + Case Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 sg-glass p-7 sm:p-9 space-y-5">
            <StudioEyebrow>Key Technical Bottlenecks</StudioEyebrow>
            <h2 className="text-2xl font-semibold">What triggers {cfg.name} teams to switch partners</h2>
            <ul className="space-y-3">
              {page.painPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-[#3a3a3a]">
                  <ShieldAlert className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 sg-glass p-7 sm:p-9 space-y-5">
            <StudioEyebrow>Production Deliverables</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Shipped cleanly inside your repositories</h2>
            <ul className="space-y-3">
              {page.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-[#3a3a3a]">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section id="case-blueprint" className="sg-glass p-7 sm:p-10 space-y-5 scroll-mt-28">
          <div className="flex items-center gap-2 sg-mono text-[#e01e1e]">
            <Layers className="w-4 h-4" /> Reference Architecture Case Study Blueprint
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold">{page.caseBlueprint.title}</h2>
          <AnnotatedBlueprintSvg
            eyebrow={`${cfg.shortName} Regional Architecture Blueprint`}
            title={page.caseBlueprint.title}
            layers={[
              page.caseBlueprint.stack[0] || "Edge UI & SSO Auth",
              page.caseBlueprint.stack[1] || "AI & Domain API Mesh",
              page.caseBlueprint.stack[2] || "Encrypted Cloud Data",
              page.caseBlueprint.stack[3] || "CI/CD & Compliance",
            ]}
            imageSrc="/images/blog-transformation.svg"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#3a3a3a]">
            <div className="p-5 rounded-2xl bg-white/80 border border-black/10 space-y-1.5">
              <strong className="block text-[#111111]">Problem &amp; Domain Constraints</strong>
              <p>{page.caseBlueprint.problem}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/80 border border-black/10 space-y-1.5">
              <strong className="block text-[#111111]">Cloud &amp; Engineering Architecture</strong>
              <p>{page.caseBlueprint.architecture}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {page.caseBlueprint.stack.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full bg-black/5 border border-black/10 text-xs font-mono">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Hub-and-Spoke Internal Link Velocity */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <StudioEyebrow>Related {cfg.name} &amp; Global Resources</StudioEyebrow>
              <h2 className="text-2xl font-semibold">Continue exploring {cfg.currencyCode} solutions &amp; free tools</h2>
            </div>
            <Link href={`/${code}`} className="text-xs font-mono uppercase tracking-wider text-[#e01e1e] hover:underline">
              Browse all {allCountryPages.length} {cfg.shortName} pages →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${code}/${rel.slug}`}
                className="sg-glass sg-glass-hover p-5 hover:border-[#e01e1e] transition-colors flex flex-col justify-between gap-2"
              >
                <span className="text-[11px] font-mono text-[#e01e1e]">{rel.badge}</span>
                <strong className="text-base">{rel.h1}</strong>
                <span className="text-xs font-mono text-[#4a4a4a]">{rel.priceRangeLocal} →</span>
              </Link>
            ))}
            <Link href="/reports/global-it-outsourcing-cost-index-2026" className="sg-glass p-5 hover:border-[#e01e1e] transition-colors flex flex-col justify-between gap-2">
              <span className="text-[11px] font-mono text-[#e01e1e]">2026 Global Benchmark Study</span>
              <strong className="text-base">Global IT Outsourcing Cost Index: US vs UK vs UAE vs India</strong>
              <span className="text-xs font-mono text-[#4a4a4a]">Read annual report →</span>
            </Link>
            <Link href="/tools" className="sg-glass p-5 hover:border-[#e01e1e] transition-colors flex flex-col justify-between gap-2">
              <span className="text-[11px] font-mono text-[#e01e1e]">Free Engineering Micro-Tools</span>
              <strong className="text-base">JSON-LD Schema Generator, AWS vs Azure &amp; Compliance Tools</strong>
              <span className="text-xs font-mono text-[#4a4a4a]">Launch free tools →</span>
            </Link>
          </div>
        </section>

        <div id="page-faqs" className="scroll-mt-28">
          <FaqSection items={page.faqs} title={`FAQs: ${page.badge}`} />
        </div>

        {/* High-Contrast Dark Executive Conversion Climax */}
        <section className="rounded-3xl bg-gradient-to-br from-[#111111] via-[#191919] to-[#261113] text-white p-8 sm:p-12 shadow-2xl border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#ff6b8b]">
              <span className="w-2 h-2 rounded-full bg-[#e01e1e] sg-svg-pulse" />
              Ready to Execute · {cfg.name} Engineering Desk
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold !text-white leading-tight">
              Launch your {page.badge} build under mutual NDA
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Skip agency markups and lock predictable {cfg.currencyCode} milestones ({page.priceRangeLocal}) with 80+
              in-house developers, AI engineers &amp; Playwright QA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="sg-pill-btn text-sm">
              Book {cfg.timezoneLabel} Call <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/917708807942?text=${encodeURIComponent(`Hi SantoGe ${cfg.name} Desk, let's scope ${page.h1}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Now
            </a>
          </div>
        </section>

        <div className="pt-2">
          <MultiStepEnquiryForm formId={`${code}_bottom_${page.slug}`} sourceLabel={`${code}_bottom_${page.slug}`} />
        </div>
      </div>
    </StudioPage>
  )
}
