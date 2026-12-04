"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { ConversionCostRadialSvg, HeroOrbitalVisualSvg } from "@/components/animated-visuals"
import { pricingFaqs } from "@/lib/faq-data"

const models = [
  {
    name: "Fixed-Scope MVP / Feature",
    fromPrice: "Fixed Milestone Proposal",
    bestFor: "Defined web apps, AI agents, or Phase 1 ERPs with locked deliverables.",
    bullets: [
      "Detailed specification & wireframe sign-off upfront",
      "Milestone-based invoicing (UK-registered contract)",
      "Includes QA automation & cloud production rollout",
      "100% source code & IP ownership from Day 1",
    ],
  },
  {
    name: "Dedicated Engineering Team",
    fromPrice: "Flexible Monthly Pod Retainer",
    bestFor: "Scaleups & enterprises needing continuous product velocity with our 80+ staff.",
    bullets: [
      "Cross-functional pod: Devs + AI/ML + QA + PM/BA",
      "Daily standups overlapping US/UK/AU/UAE/CET hours",
      "Flexible scaling up/down with monthly cadence",
      "Direct Slack/Teams & Jira/Linear collaboration",
    ],
  },
  {
    name: "Hire Individual Engineers",
    fromPrice: "Monthly / Dedicated Allocation",
    bestFor: "Filling React, Python, AI/ML, Node.js, or Flutter capacity fast.",
    bullets: [
      "Pre-vetted engineers from our 80-person India hub",
      "Backed by senior internal architects & code review",
      "Zero recruitment fees or payroll overhead",
      "Rapid technical interview & sprint onboarding",
    ],
  },
]

export default function PricingPage() {
  return (
    <StudioPage watermark="PRICING">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — Transparent Pricing</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Predictable engineering pricing built for international buyers.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                <strong>Answer-first overview:</strong> Contract directly with our UK-registered entity while saving
                40–60% vs onshore hiring through our 80-person engineering delivery centre in India. Start with an exact
                scope estimate or use our instant calculator.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/cost-estimator" className="sg-pill-btn">
                  Try Cost Estimator
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#estimate" className="sg-pill-btn-outline">
                  Request Custom Quote
                </a>
              </div>
              <ConversionCostRadialSvg currencyCode="USD / GBP / AED" savingsLabel="40–65% Lower vs Domestic Agencies" />
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="Multi-Currency Billing"
                title="Fixed Milestones or Monthly Pods in USD, GBP, AED, CAD & AUD"
                nodes={["Fixed-Price MVP", "Dedicated Squad", "Direct Dev Hiring", "SLA Support"]}
                footerLeft="Zero Hidden Markups"
                footerRight="100% Client IP Ownership"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="Pricing"
          headline="Transparent milestones. No surprises."
          sub="Fixed-price phases or a monthly dedicated pod, priced openly in your currency."
          backdrop="PRICE"
          tone="light"
          stats={[{ value: "40–60%", label: "below onshore" }, { value: "Fixed", label: "milestones" }, { value: "Monthly", label: "pods" }]}
        />

        {/* Models */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {models.map((m, idx) => (
            <div key={m.name} className="sg-glass p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="sg-mono text-[#e01e1e]">0{idx + 1} — Engagement Model</span>
                <h2 className="text-2xl font-semibold text-[#111111]">{m.name}</h2>
                <div className="text-lg font-semibold text-[#e01e1e]">{m.fromPrice}</div>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">{m.bestFor}</p>
                <ul className="space-y-2.5 pt-2">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#3a3a3a]">
                      <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#estimate" className="sg-pill-btn-outline w-full text-sm">
                Lock Quote Under NDA
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Regional Currency Links */}
        <div className="sg-glass p-8 mb-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="sg-mono text-[#e01e1e]">Local Billing &amp; Currency Guides</span>
            <p className="text-sm text-[#3a3a3a]">View local compliance, billing currency, and timezone overlap for your region:</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "UK (GBP)", href: "/uk" },
              { label: "USA (USD)", href: "/us" },
              { label: "Australia (AUD)", href: "/au" },
              { label: "Canada (CAD)", href: "/ca" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className="sg-tag hover:text-[#e01e1e]">
                {r.label} →
              </Link>
            ))}
          </div>
        </div>

        <FaqSection eyebrow="02 — Pricing FAQs" heading="Commercial & Billing Questions" items={pricingFaqs} />

        <MultiStepEnquiryForm sourceLabel="pricing_page" />
      </div>
    </StudioPage>
  )
}
