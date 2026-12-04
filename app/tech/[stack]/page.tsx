"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { ArchitecturePipelineSvg } from "@/components/animated-visuals"
import { techPracticesBySlug } from "@/lib/tech-data"

export default function TechDetailPage({ params }: { params: { stack: string } }) {
  const tech = techPracticesBySlug[params.stack]
  if (!tech) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Technology practice not found</h1>
          <Link href="/tech" className="sg-pill-btn">
            View All Tech Stacks
          </Link>
        </div>
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="STACK">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/tech" className="hover:text-[#e01e1e]">
            Tech Stacks
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111]">{tech.name}</span>
        </nav>

        <div className="max-w-4xl space-y-6 mb-12">
          <StudioEyebrow>Dedicated Stack Practice</StudioEyebrow>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.03] tracking-tight">{tech.h1}</h1>
          <div className="p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
            <strong className="text-[#111111] block mb-1">Answer-First Overview</strong>
            {tech.answerFirst}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#estimate" className="sg-pill-btn">
              Get Estimate <ArrowRight className="w-4 h-4" />
            </a>
            <Link href={`/hire-developers/${tech.relatedHireSlug}`} className="sg-pill-btn-outline">
              Or Hire Dedicated {tech.name.split(",")[0]} Devs →
            </Link>
          </div>
        </div>

        <TrustStrip />

        <ProductPreview
          kind={"devops"}
          title={"Production pipelines, not prototypes"}
          intro={"Every stack we use ships with CI/CD, automated end-to-end tests and security scanning from the first sprint."}
          points={["Build, test, scan and deploy on every merge", "End-to-end tests guarding every critical journey", "Container-based, zero-downtime releases", "Monitoring and alerting wired in before launch"]}
        />

        <div className="mb-14">
          <ArchitecturePipelineSvg countryShort={tech.name.split(",")[0]} cloudRegion="AWS / Azure VPC" compliance="Typed Code + Playwright CI" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="sg-glass p-8 space-y-4">
            <StudioEyebrow>02 — Ideal Use Cases</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Where {tech.name} excels</h2>
            <ul className="space-y-3">
              {tech.bestUseCases.map((u) => (
                <li key={u} className="flex items-start gap-2.5 text-sm text-[#3a3a3a]">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{u}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sg-glass p-8 space-y-4">
            <StudioEyebrow>03 — Engineering Standards</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Mandatory quality gates</h2>
            <ul className="space-y-3">
              {tech.architectureStandards.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-[#3a3a3a]">
                  <ShieldCheck className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-3">
              <Link href={`/services/${tech.relatedServiceSlug}`} className="sg-tag hover:text-[#e01e1e]">
                Explore Service Track →
              </Link>
              <Link href="/roi-calculator" className="sg-tag hover:text-[#e01e1e]">
                Run ROI Calculator →
              </Link>
            </div>
          </div>
        </div>

        <FaqSection eyebrow="04 — Stack FAQs" heading={`${tech.name} Questions`} items={tech.faqs} />

        <MultiStepEnquiryForm sourceLabel={`tech_${tech.slug}`} />
      </div>
    </StudioPage>
  )
}
