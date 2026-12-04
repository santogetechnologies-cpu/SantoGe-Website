"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { ArchitecturePipelineSvg, HeroOrbitalVisualSvg } from "@/components/animated-visuals"
import { serviceDetails } from "@/lib/services-data"
import { servicesFaqs } from "@/lib/faq-data"

export default function ServicesPage() {
  return (
    <StudioPage watermark="SERVICES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        {/* Hero + Animated Architecture Orbital Mesh */}
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — B2B Engineering Capabilities</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Custom Software, AI &amp; Dedicated Teams — Built by 80+ In-House Specialists.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                <strong>Answer-first overview:</strong> SantoGe Technologies is a software engineering
                business operating in the UK and India with an 80-person delivery centre in India serving clients in the USA, UK, Australia, Canada, UAE,
                and Europe. Launch via fixed-price Phase 1 milestones or dedicated monthly squads with rapid onboarding
                under mutual NDA and 100% IP transfer.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#estimate" className="sg-pill-btn">
                  Get a Free Estimate
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/cost-estimator" className="sg-pill-btn-outline">
                  Calculate Cost in 60s
                </Link>
                <Link href="/hire-developers" className="sg-pill-btn-outline">
                  Hire Dedicated Engineers
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="11 Engineering Disciplines"
                title="Full-Stack Software, Private AI & ERP Mesh"
                nodes={["Custom Software", "Private AI / RAG", "Cloud & DevOps", "Playwright QA"]}
                footerLeft="UK & India"
                footerRight="80+ India Hub · Zero Outsourcing"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="Services"
          headline="Custom software, AI and cloud, engineered to production."
          sub="From first workshop to a monitored production release, with one accountable pod."
          backdrop="BUILD"
          tone="light"
          stats={[{ value: "80+", label: "engineers" }, { value: "8–20", label: "weeks to launch" }, { value: "100%", label: "IP yours" }]}
        />

        <div className="mb-14">
          <ArchitecturePipelineSvg countryShort="GLOBAL" cloudRegion="AWS / Azure VPC" compliance="Mutual NDA & SOC 2 Ready" />
        </div>

        {/* All 11 Service Landing Pages Grid */}
        <StudioReveal delay={60}>
          <div className="mb-20 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <StudioEyebrow>02 — Complete Service Directory</StudioEyebrow>
                <h2 className="text-3xl font-semibold">11 Specialized Engineering Services</h2>
              </div>
              <Link href="/pricing" className="sg-mono text-[#e01e1e] hover:underline">
                View Engagement &amp; Pricing Models →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceDetails.map((svc, idx) => (
                <article key={svc.slug} className="group sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="sg-mono text-[#e01e1e]">
                        {String(idx + 1).padStart(2, "0")} — {svc.timelineRange.split(" ")[0]} wks
                      </span>
                      <span className="sg-tag">100% IP</span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#111111] group-hover:text-[#e01e1e] transition-colors">
                      <Link href={`/services/${svc.slug}`}>{svc.eyebrow.split("— ")[1] || svc.h1}</Link>
                    </h3>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{svc.answerFirst}</p>
                    <ul className="space-y-1.5 pt-2">
                      {svc.deliverables.slice(0, 2).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-[#3a3a3a]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e] mt-0.5 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#6b6b6b] truncate max-w-[180px]">{svc.costRange}</span>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#e01e1e] shrink-0"
                    >
                      Details &amp; Stack <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </StudioReveal>

        {/* Mid-Page Conversion Banner */}
        <div className="sg-glass p-8 sm:p-10 mb-20 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-[#e01e1e]/20">
          <div className="space-y-2 max-w-2xl">
            <span className="sg-mono text-[#e01e1e]">Need Dedicated Talent Instead of Fixed Scope?</span>
            <h2 className="text-2xl font-semibold">Embed AI/ML, Python, React, Node.js or Flutter engineers</h2>
            <p className="text-sm text-[#4a4a4a]">
              Access our 80+ person permanent staff overlapping UK, US, Australia, Canada, UAE &amp; Europe hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/hire-developers" className="sg-pill-btn text-sm">
              Explore Hire Developers <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/how-we-work" className="sg-pill-btn-outline text-sm">
              Delivery Process
            </Link>
          </div>
        </div>

        <FaqSection
          eyebrow="03 — Buyer FAQs"
          heading="Common Software & AI Procurement Questions"
          items={servicesFaqs}
        />

        <MultiStepEnquiryForm sourceLabel="services_hub" />
      </div>
    </StudioPage>
  )
}
