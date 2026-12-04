"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { ConversionCostRadialSvg, LiveOverlapTimelineSvg } from "@/components/animated-visuals"
import { hireRolesBySlug } from "@/lib/hire-data"

export default function HireRolePage({ params }: { params: { role: string } }) {
  const role = hireRolesBySlug[params.role]

  if (!role) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Role not found</h1>
          <Link href="/hire-developers" className="sg-pill-btn">
            Back to Hire Developers
          </Link>
        </div>
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="ENGINEERS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/hire-developers" className="hover:text-[#e01e1e]">
            Hire Developers
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111]">{role.roleName}</span>
        </nav>

        {/* Section 1: Above-the-Fold Split Hero */}
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>Staff Augmentation · 80+ India Pool</StudioEyebrow>
              <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">
                {role.h1}
              </h1>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
                <strong className="text-[#111111] block mb-1">Answer-First Summary</strong>
                {role.answerFirst}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/cost-estimator" className="sg-pill-btn">
                  Cost Estimator <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href={`/services/${role.relatedService}`} className="sg-pill-btn-outline">
                  Or Fixed-Scope Project →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MultiStepEnquiryForm compact defaultService="Hire Developers" sourceLabel={`hero_hire_${role.slug}`} />
            </div>
          </div>
        </StudioReveal>

        {/* Onboarding & Trial Summary Cards */}
        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-14">
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Onboarding Speed</span>
            <p className="text-sm font-semibold">{role.onboardingTime}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Trial &amp; Risk Reversal</span>
            <p className="text-sm font-semibold">{role.trialNote}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Contract &amp; IP</span>
            <p className="text-sm font-semibold">UK-Registered · Mutual NDA · 100% IP</p>
          </div>
        </div>

        <TrustStrip />

        <ProductPreview
          kind={"sprint"}
          title={"Your dedicated pod, visible every single day"}
          intro={"Engineers work inside your tools. You see tickets move, pull requests merge and releases ship in real time."}
          points={["Shared sprint board with daily progress", "Pull requests reviewed and merged in your GitHub", "Live overlap with your timezone for stand-ups", "Replace or scale engineers within days, not months"]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center mb-14">
          <div className="lg:col-span-8">
            <LiveOverlapTimelineSvg countryName="Client Timezone" overlapWindow="4–7h daily live overlap + overnight PRs" />
          </div>
          <div className="lg:col-span-4">
            <ConversionCostRadialSvg currencyCode="USD/GBP" savingsLabel="45–65% Lower Cost vs Onshore" />
          </div>
        </div>

        {/* Rates by Seniority */}
        <section className="sg-glass p-8 sm:p-10 mb-14 space-y-5">
          <StudioEyebrow>02 — Seniority Rate Card</StudioEyebrow>
          <h2 className="text-2xl sm:text-3xl font-semibold">Indicative {role.roleName} engagement tiers</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-black/15">
                  <th className="py-3 pr-4">Seniority Tier</th>
                  <th className="py-3 pr-4">Experience</th>
                  <th className="py-3 pr-4">Full-Time Monthly</th>
                  <th className="py-3">Hourly Equivalent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[#3a3a3a]">
                {role.rates.map((r) => (
                  <tr key={r.level}>
                    <td className="py-3.5 pr-4 font-semibold text-[#111111]">{r.level}</td>
                    <td className="py-3.5 pr-4">{r.experience}</td>
                    <td className="py-3.5 pr-4 text-[#e01e1e] font-semibold">{r.monthlyRange}</td>
                    <td className="py-3.5">{r.hourlyRange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Skills Matrix + Vetting Process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-6 sg-glass p-8 space-y-5">
            <StudioEyebrow>03 — Technical Skills Matrix</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Verified engineering capabilities</h2>
            <div className="space-y-4">
              {role.skillsMatrix.map((m) => (
                <div key={m.domain} className="space-y-2">
                  <span className="sg-mono block text-[#e01e1e]">{m.domain}</span>
                  <div className="flex flex-wrap gap-2">
                    {m.skills.map((s) => (
                      <span key={s} className="sg-tag text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 sg-glass p-8 space-y-5">
            <StudioEyebrow>04 — Internal Vetting</StudioEyebrow>
            <h2 className="text-2xl font-semibold">4-stage vetting across our 80+ team</h2>
            <div className="space-y-3">
              {role.vettingProcess.map((v) => (
                <div key={v.step} className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <strong className="text-sm text-[#111111] block">{v.step}</strong>
                  <p className="text-xs text-[#4a4a4a]">{v.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hiring Steps + Comparison */}
        <div className="sg-glass p-8 sm:p-10 mb-14 space-y-6">
          <StudioEyebrow>05 — Compare Options</StudioEyebrow>
          <h2 className="text-2xl font-semibold">In-House vs Freelancers vs SantoGe {role.roleName}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-5 rounded-2xl bg-white border border-black/10 space-y-2">
              <strong className="block text-base">Local In-House Hire</strong>
              <p className="text-xs text-[#4a4a4a]">3–5 months recruiting fees, payroll benefits &amp; high fixed burn.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-black/10 space-y-2">
              <strong className="block text-base">Solo Marketplace Freelancers</strong>
              <p className="text-xs text-[#4a4a4a]">Unverified code quality, zero peer review, sudden availability drops.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#e01e1e]/5 border border-[#e01e1e]/30 space-y-2">
              <strong className="block text-base text-[#e01e1e]">SantoGe Dedicated Engineer</strong>
              <p className="text-xs text-[#222] flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                Permanent 80+ studio staff, UK-registered NDA contract, senior code review &amp; flexible scaling.
              </p>
            </div>
          </div>
        </div>

        <FaqSection eyebrow="06 — Role FAQs" heading={`Hiring ${role.roleName} FAQs`} items={role.faqs} />

        <MultiStepEnquiryForm defaultService="Hire Developers" sourceLabel={`hire_${role.slug}`} />
      </div>
    </StudioPage>
  )
}
