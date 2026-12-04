"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import CinematicBand from "@/components/cinematic-band"
import { hashString, interfaceForScene, sceneFor } from "@/lib/page-theme"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { serviceDetailsBySlug } from "@/lib/services-data"

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = serviceDetailsBySlug[params.slug]

  if (!service) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Service not found</h1>
          <Link href="/services" className="sg-pill-btn">
            View All IT Services
          </Link>
        </div>
      </StudioPage>
    )
  }

  const shortTitle = service.eyebrow.split("— ")[1] || service.h1

  return (
    <StudioPage watermark="ENGINEERING">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/services" className="hover:text-[#e01e1e]">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111]">{shortTitle}</span>
        </nav>

        {/* Section 1: Above-the-Fold Split Conversion Hero */}
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>{service.eyebrow}</StudioEyebrow>
              <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">
                {service.h1}
              </h1>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
                <strong className="text-[#111111] block mb-1">Answer-First Executive Summary</strong>
                {service.answerFirst}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/cost-estimator" className="sg-pill-btn">
                  Calculate Cost in 60s <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href={`/hire-developers/${service.relatedHire}`} className="sg-pill-btn-outline">
                  Or Hire Dedicated Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MultiStepEnquiryForm compact defaultService={shortTitle} sourceLabel={`hero_service_${service.slug}`} />
            </div>
          </div>
        </StudioReveal>

        {/* Commercial Quick Spec Grid */}
        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-14">
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Indicative Budget Range</span>
            <p className="text-sm font-semibold text-[#111111]">{service.costRange}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Typical Delivery Timeline</span>
            <p className="text-sm font-semibold text-[#111111]">{service.timelineRange}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Default Engineering Pod</span>
            <p className="text-sm font-semibold text-[#111111]">{service.startingTeam}</p>
          </div>
        </div>

        <TrustStrip />

        <ProductPreview
          kind={interfaceForScene(sceneFor(params.slug))}
          title={"A live look at the software we deliver"}
          intro={"Every engagement ends in production software your team actually uses: fast, observable and fully documented."}
          points={["Role-based dashboards wired to your real data", "Automated tests and zero-downtime releases from day one", "Integrations with the tools your team already uses", "100% of the source code and IP in your own repositories"]}
        />

        <CinematicBand
          kicker={service.eyebrow.split("— ")[1] || "How we deliver"}
          headline={`From first workshop to production in ${service.timelineRange.split(" for")[0]}.`}
          sub="One accountable pod, a fixed architecture sign-off in week one, and working software on staging every two weeks."
          backdrop={(service.eyebrow.split("— ")[1] || "SHIP").split(" ")[0].toUpperCase()}
          tone={hashString(params.slug) % 2 ? "dark" : "light"}
          stats={[
            { value: "80+", label: "in-house engineers" },
            { value: "2 wks", label: "release cadence" },
            { value: "100%", label: "IP transferred" },
          ]}
        />

        {/* Who It Is For & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          <div className="sg-glass p-8 space-y-4">
            <StudioEyebrow>Who this is built for</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Ideal buyer scenarios</h2>
            <ul className="space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#3a3a3a] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sg-glass p-8 space-y-4">
            <StudioEyebrow>Concrete deliverables</StudioEyebrow>
            <h2 className="text-2xl font-semibold">What you actually receive</h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#3a3a3a] leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process with Timelines */}
        <section className="mb-16 space-y-6">
          <div className="space-y-2">
            <StudioEyebrow>Execution &amp; sprints</StudioEyebrow>
            <h2 className="text-2xl sm:text-3xl font-semibold">Our 4-stage delivery cadence</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.processSteps.map((step, i) => (
              <div key={step.stage} className="sg-glass p-6 space-y-2.5">
                <span className="sg-mono text-[#e01e1e] block">{step.timing}</span>
                <h3 className="text-base font-semibold text-[#111111]">{step.stage}</h3>
                <p className="text-xs sm:text-sm text-[#4a4a4a] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deep Architectural Substance */}
        <section className="sg-glass p-8 sm:p-10 mb-16 space-y-4">
          <StudioEyebrow>Engineering perspective</StudioEyebrow>
          <h2 className="text-2xl sm:text-3xl font-semibold">Why engineering discipline drives lower TCO</h2>
          <div className="space-y-4 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
            {service.deepOverview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* Mid-Page Conversion CTA */}
        <div className="sg-glass p-8 sm:p-10 border-[#e01e1e]/25 bg-gradient-to-br from-white via-[#FFF7F8] to-[#FFF0F2] mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#e01e1e]">
              NDA First · 100% IP Ownership
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111]">
              Ready for a tailored {shortTitle} roadmap &amp; price breakdown?
            </h2>
            <p className="text-sm text-[#4a4a4a]">
              Share your requirements with our 80+ India engineers under our UK-registered contract.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href="#estimate" className="sg-pill-btn text-sm">
              Get Estimate Now
            </a>
            <Link href="/case-studies" className="sg-pill-btn-outline text-sm">
              View Case Studies
            </Link>
          </div>
        </div>

        {/* Tech Stack + Risk Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5 sg-glass p-7 space-y-5">
            <StudioEyebrow>Production stack</StudioEyebrow>
            <h2 className="text-xl font-semibold">Proven technologies</h2>
            <div className="space-y-4">
              {service.techStack.map((grp) => (
                <div key={grp.category} className="space-y-2">
                  <span className="sg-mono block">{grp.category}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((tech) => (
                      <span key={tech} className="sg-tag text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 sg-glass p-7 space-y-5">
            <StudioEyebrow>Risk control</StudioEyebrow>
            <h2 className="text-xl font-semibold">Common delivery risks &amp; how we neutralize them</h2>
            <div className="space-y-3">
              {service.risksAndMitigation.map((r) => (
                <div key={r.risk} className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <strong className="block text-sm text-[#111111]">Risk: {r.risk}</strong>
                  <p className="text-xs sm:text-sm text-[#4a4a4a]">Mitigation: {r.mitigation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Links (Rule #1 compliant: zero links to /) */}
        <div className="sg-glass p-7 mb-16 space-y-4">
          <span className="sg-mono text-[#e01e1e] block">Related Capabilities &amp; Proof</span>
          <div className="flex flex-wrap gap-2.5">
            {service.relatedServices.map((relSlug) => {
              const target = serviceDetailsBySlug[relSlug]
              if (!target) return null
              return (
                <Link key={relSlug} href={`/services/${relSlug}`} className="sg-tag hover:text-[#e01e1e]">
                  {target.eyebrow.split("— ")[1]} →
                </Link>
              )
            })}
            <Link href={`/hire-developers/${service.relatedHire}`} className="sg-tag sg-tag-accent">
              Hire Engineers for This Track →
            </Link>
            <Link href="/case-studies" className="sg-tag hover:text-[#e01e1e]">
              Related Case Studies →
            </Link>
            <Link href="/pricing" className="sg-tag hover:text-[#e01e1e]">
              Pricing &amp; Retainers →
            </Link>
          </div>
        </div>

        <FaqSection eyebrow="Service FAQs" heading={`${shortTitle} FAQs`} items={service.faqs} />

        <MultiStepEnquiryForm defaultService={shortTitle} sourceLabel={`service_${service.slug}`} />
      </div>
    </StudioPage>
  )
}
