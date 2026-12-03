"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import type { CountryProfile } from "@/lib/countries-data"

export default function RegionLanding({ region }: { region: CountryProfile }) {
  return (
    <StudioPage watermark={region.code.toUpperCase()}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-12">
            <StudioEyebrow>
              {region.countryName} Delivery · Billing in {region.currency}
            </StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.03] tracking-tight">
              {region.h1}
            </h1>
            <div className="p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
              <strong className="text-[#111111] block mb-1">Answer-First Regional Summary</strong>
              {region.answerFirst}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Get Estimate in {region.currency} <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                Open Cost Estimator
              </Link>
              <Link href="/hire-developers" className="sg-pill-btn-outline">
                Hire Dedicated Engineers
              </Link>
            </div>
          </div>
        </StudioReveal>

        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-14">
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Timezone Overlap</span>
            <p className="text-sm font-semibold">{region.timezoneWindow}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Billing Currency &amp; Entity</span>
            <p className="text-sm font-semibold">UK-Registered · {region.currency}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Local Clients &amp; Proof</span>
            <p className="text-sm font-semibold">{region.localProofSlot}</p>
          </div>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 sg-glass p-8 space-y-5">
            <StudioEyebrow>02 — Built For {region.countryName} Buyers</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Why {region.countryName} teams work with SantoGe</h2>
            <div className="space-y-4">
              {region.localBenefits.map((b) => (
                <div key={b.title} className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <strong className="text-sm text-[#111111] block">{b.title}</strong>
                  <p className="text-xs sm:text-sm text-[#4a4a4a]">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 sg-glass p-8 space-y-5">
            <StudioEyebrow>03 — Regional Budgets &amp; Compliance</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Indicative {region.currency} ranges</h2>
            <div className="space-y-3">
              {region.pricingExamples.map((p) => (
                <div key={p.label} className="p-4 rounded-xl bg-white border border-black/10 flex justify-between items-center text-sm">
                  <span className="font-medium text-[#222]">{p.label}</span>
                  <span className="font-semibold text-[#e01e1e]">{p.range}</span>
                </div>
              ))}
            </div>
            <ul className="space-y-2 pt-2">
              {region.complianceFocus.map((c) => (
                <li key={c} className="flex items-center gap-2 text-xs font-medium text-[#3a3a3a]">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FaqSection eyebrow="04 — Local FAQs" heading={`${region.countryName} Engagement Questions`} items={region.faqs} />

        <MultiStepEnquiryForm sourceLabel={`region_${region.code}`} />
      </div>
    </StudioPage>
  )
}
