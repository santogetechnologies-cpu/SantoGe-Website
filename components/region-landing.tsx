"use client"

import type React from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { AnnotatedBlueprintSvg, ArchitecturePipelineSvg, LiveOverlapTimelineSvg } from "@/components/animated-visuals"
import type { CountryProfile } from "@/lib/countries-data"

export default function RegionLanding({
  region,
  extraContent,
}: {
  region: CountryProfile
  extraContent?: React.ReactNode
}) {
  return (
    <StudioPage watermark={region.code.toUpperCase()}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>
                {region.countryName} Delivery · Billing in {region.currency}
              </StudioEyebrow>
              <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">
                {region.h1}
              </h1>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
                <strong className="text-[#111111] block mb-1">Answer-First Regional Summary</strong>
                {region.answerFirst}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/cost-estimator" className="sg-pill-btn">
                  Open Cost Estimator <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/hire-developers" className="sg-pill-btn-outline">
                  Hire Dedicated Engineers
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MultiStepEnquiryForm compact sourceLabel={`hero_region_${region.code}`} />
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

        <ProductPreview
          kind={"sprint"}
          title={"Your delivery board, in your timezone"}
          intro={"A permanent pod working inside your tools, with a daily live overlap for stand-ups and reviews."}
          points={["Shared sprint board with daily progress", "Pull requests merged into your repositories", "Fixed milestones or a monthly dedicated pod", "UK contract, mutual NDA and full IP transfer"]}
        />

        <div className="space-y-6 mb-14">
          <LiveOverlapTimelineSvg countryName={region.countryName} overlapWindow={region.timezoneWindow} />
          <ArchitecturePipelineSvg countryShort={region.code.toUpperCase()} cloudRegion={`${region.countryName} Cloud VPC`} compliance={region.complianceFocus[0] || "Mutual NDA"} />
          <AnnotatedBlueprintSvg
            eyebrow={`${region.countryName} Sovereign Cloud Blueprint`}
            title={`End-to-End Architecture Engineered for ${region.countryName}`}
            layers={[
              `${region.currency} Transparent Scope`,
              "Private AI / RAG & APIs",
              region.complianceFocus[0] || "Regional Compliance",
              "Playwright QA & 100% IP",
            ]}
            imageSrc="/images/blog-transformation.svg"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 sg-glass sg-glass-hover p-8 space-y-5">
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

          <div className="lg:col-span-5 sg-glass sg-glass-hover p-8 space-y-5">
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

        {extraContent && <div className="mb-16 space-y-12">{extraContent}</div>}

        <FaqSection eyebrow="04 — Local FAQs" heading={`${region.countryName} Engagement Questions`} items={region.faqs} />

        {/* Cross-Region & CET Corridor Switcher */}
        <div className="sg-glass p-6 mb-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="sg-mono text-[#e01e1e]">Regional &amp; CET Corridors</span>
          <div className="flex flex-wrap gap-2">
            {[
              { code: "uk", label: "UK (GBP)", href: "/uk" },
              { code: "us", label: "USA (USD)", href: "/us" },
              { code: "eu-dach", label: "DACH (CET)", href: "/eu-dach" },
              { code: "eu-nordics", label: "Nordics (CET)", href: "/eu-nordics" },
              { code: "eu-benelux", label: "Benelux (CET)", href: "/eu-benelux" },
              { code: "uae", label: "UAE (AED)", href: "/ae" },
              { code: "au", label: "Australia (AUD)", href: "/au" },
              { code: "ca", label: "Canada (CAD)", href: "/ca" },
              { code: "eu", label: "Europe (EUR)", href: "/eu" },
            ]
              .filter((r) => r.code !== region.code)
              .map((r) => (
                <Link key={r.code} href={r.href} className="sg-tag text-xs hover:text-[#e01e1e]">
                  {r.label}
                </Link>
              ))}
          </div>
        </div>

        <MultiStepEnquiryForm sourceLabel={`region_${region.code}`} />
      </div>
    </StudioPage>
  )
}
