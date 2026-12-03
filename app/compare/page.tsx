"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { compareData } from "@/lib/compare-data"

export default function CompareHubPage() {
  return (
    <StudioPage watermark="COMPARE">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="max-w-4xl space-y-6 mb-12">
          <StudioEyebrow>Executive Decision Matrices</StudioEyebrow>
          <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
            Build vs Buy, Architecture &amp; Outsourcing Comparisons.
          </h1>
          <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
            Honest engineering trade-off guides designed for founders, CTOs, and finance leads making technical buying
            decisions across the USA, UK, Australia, Canada, UAE, and Europe.
          </p>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {compareData.map((c, idx) => (
            <div key={c.slug} className="sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="sg-mono text-[#e01e1e]">0{idx + 1} · Comparison</span>
                <h2 className="text-xl font-semibold text-[#111111]">
                  <Link href={`/compare/${c.slug}`} className="hover:text-[#e01e1e]">
                    {c.optionA} vs {c.optionB}
                  </Link>
                </h2>
                <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{c.answerFirst}</p>
              </div>
              <Link href={`/compare/${c.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e01e1e] pt-3 border-t border-black/10">
                View Full Comparison Table <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="compare_hub" />
      </div>
    </StudioPage>
  )
}
