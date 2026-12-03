"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { ConversionCostRadialSvg } from "@/components/animated-visuals"
import { compareBySlug } from "@/lib/compare-data"

export default function CompareDetailPage({ params }: { params: { slug: string } }) {
  const item = compareBySlug[params.slug]
  if (!item) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Comparison not found</h1>
          <Link href="/compare" className="sg-pill-btn">
            View Comparisons
          </Link>
        </div>
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="COMPARE">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/compare" className="hover:text-[#e01e1e]">
            Comparisons
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111] truncate max-w-full sm:max-w-lg">{item.h1}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12 sg-hero-spotlight">
          <div className="lg:col-span-8 space-y-6">
            <StudioEyebrow>Unbiased Buyer Comparison</StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.04] tracking-tight">{item.h1}</h1>
            <div className="p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
              <strong className="text-[#111111] block mb-1">Answer-First Verdict</strong>
              {item.answerFirst}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Get Tailored Recommendation <ArrowRight className="w-4 h-4" />
              </a>
              <Link href={item.recommendedHref} className="sg-pill-btn-outline">
                {item.recommendedLabel}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4">
            <ConversionCostRadialSvg currencyCode="GLOBAL" savingsLabel="Data-Driven Buyer Choice" />
          </div>
        </div>

        <TrustStrip />

        {/* Matrix */}
        <section className="sg-glass p-7 sm:p-10 mb-14 space-y-5">
          <StudioEyebrow>02 — Side-by-Side Breakdown</StudioEyebrow>
          <h2 className="text-2xl font-semibold">{item.optionA} vs {item.optionB}</h2>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white/85">
            <table className="w-full text-sm text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-black/10 bg-[#111111]/[0.03] text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                  <th className="py-3 px-4">Criterion</th>
                  <th className="py-3 px-4 text-[#e01e1e]">{item.optionA}</th>
                  <th className="py-3 px-4">{item.optionB}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[#3a3a3a]">
                {item.rows.map((r) => (
                  <tr key={r.metric} className="hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#111111]">{r.metric}</td>
                    <td className="py-3.5 px-4">{r.valA}</td>
                    <td className="py-3.5 px-4">{r.valB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* When to choose A vs B */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="sg-glass p-7 space-y-3 border-[#e01e1e]/25">
            <span className="sg-mono text-[#e01e1e]">When to Choose {item.optionA}</span>
            <ul className="space-y-2.5">
              {item.chooseAWhen.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-[#222]">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="sg-glass p-7 space-y-3">
            <span className="sg-mono">When to Choose {item.optionB}</span>
            <ul className="space-y-2.5">
              {item.chooseBWhen.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-[#4a4a4a]">
                  <CheckCircle2 className="w-4 h-4 text-black/40 mt-0.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FaqSection eyebrow="03 — Decision FAQs" heading="Common Questions" items={item.faqs} />

        <MultiStepEnquiryForm sourceLabel={`compare_${item.slug}`} />
      </div>
    </StudioPage>
  )
}
