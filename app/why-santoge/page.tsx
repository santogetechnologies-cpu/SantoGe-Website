"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import ProductPreview from "@/components/product-preview"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { LiveOverlapTimelineSvg } from "@/components/animated-visuals"
import { whyFaqs } from "@/lib/faq-data"

const tableRows = [
  {
    factor: "Legal Governance & IP",
    santoge: "UK-registered entity + Mutual NDA + 100% Day-1 Git IP",
    freelance: "Cross-border contractor risk",
    bigSi: "Complex rigid MSAs & change fees",
  },
  {
    factor: "Engineering Bench & Continuity",
    santoge: "80+ permanent staff across Dev, AI/ML, QA, UI/UX, PM & DevOps",
    freelance: "1 solo person; zero backup",
    bigSi: "High junior turnover on mid-sized accounts",
  },
  {
    factor: "Cost Efficiency",
    santoge: "40–60% below onshore US/UK/EU agencies",
    santogeNote: true,
    freelance: "Cheap upfront, expensive rework",
    bigSi: "Massive account overhead markups",
  },
  {
    factor: "Speed to Value",
    santoge: "Phase 1 MVPs in 6–10 weeks; bi-weekly staging demos",
    freelance: "Slowed by uncoordinated handoffs",
    bigSi: "3–6 months before first ship",
  },
]

export default function WhySantoGePage() {
  return (
    <StudioPage watermark="WHY US">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 space-y-6">
            <StudioEyebrow>Why Global CTOs Switch to SantoGe</StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">
              Sweet Spot of Engineering Scale, Cost Efficiency &amp; UK Accountability.
            </h1>
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
              <strong className="text-[#111111] block mb-1">The Mid-Market Engineering Advantage</strong>
              At 80 permanent specialists in India governed by a UK-registered legal entity, SantoGe is large enough to
              field complete AI/ML, QA, UI/UX, DevOps, and Full-Stack squads — and agile enough that principal
              architects stay directly involved in your code.
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/security-compliance" className="sg-pill-btn">
                Review Security &amp; IP Controls <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/how-we-work" className="sg-pill-btn-outline">
                See Our Sprint Cadence
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MultiStepEnquiryForm compact sourceLabel="hero_why_santoge" />
          </div>
        </div>

        <TrustStrip />

        <CinematicBand
          kicker="Why SantoGe"
          headline="No freelancers. No black boxes. Just shipped software."
          sub="You see the same board, pull requests and pipeline our engineers use, every single day."
          backdrop="WHY"
          tone="dark"
          stats={[{ value: "80+", label: "permanent staff" }, { value: "48h", label: "free audit" }, { value: "2 wks", label: "release cadence" }]}
        />

        <ProductPreview
          kind={"sprint"}
          title={"See the work as it happens"}
          intro={"No black boxes: you get the same live board, pull requests and release pipeline our engineers use."}
          points={["Shared sprint board with daily progress", "Pull requests reviewed in your GitHub", "Live overlap with your timezone", "Full IP transfer on every commit"]}
        />

        <div className="mb-14">
          <LiveOverlapTimelineSvg countryName="International" overlapWindow="Live overlap across US, UK, UAE, CA & AU" />
        </div>

        <div className="sg-glass p-7 sm:p-10 mb-16 space-y-5">
          <StudioEyebrow>Side-by-Side Comparison</StudioEyebrow>
          <h2 className="text-2xl sm:text-3xl font-semibold">SantoGe vs Marketplaces vs Mega-Consultancies</h2>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white/85">
            <table className="w-full text-sm text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-black/10 bg-[#111111]/[0.03] text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                  <th className="py-3 px-4">Criterion</th>
                  <th className="py-3 px-4 text-[#e01e1e]">SantoGe (UK + 80+ India)</th>
                  <th className="py-3 px-4">Freelance Marketplaces</th>
                  <th className="py-3 px-4">Global Mega-SIs / Onshore Agencies</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[#3a3a3a]">
                {tableRows.map((row) => (
                  <tr key={row.factor} className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#111111]">{row.factor}</td>
                    <td className="py-3.5 px-4 font-medium text-[#111111]">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                        <span>{row.santoge}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4">{row.freelance}</td>
                    <td className="py-3.5 px-4">{row.bigSi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <FaqSection eyebrow="Evaluation FAQs" heading="Common Vendor Selection Questions" items={whyFaqs} />

        <MultiStepEnquiryForm sourceLabel="why_santoge_bottom" />
      </div>
    </StudioPage>
  )
}
