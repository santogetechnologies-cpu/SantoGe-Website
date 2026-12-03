"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { caseStudies } from "@/lib/case-studies-data"

export default function CaseStudiesPage() {
  const industries = ["All", ...Array.from(new Set(caseStudies.map((c) => c.industry)))]
  const [selectedIndustry, setSelectedIndustry] = useState("All")

  const filtered =
    selectedIndustry === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.industry === selectedIndustry)

  return (
    <StudioPage watermark="ARCHITECTURES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-12">
            <StudioEyebrow>01 — Reference Architectures &amp; Delivery Blueprints</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              How our 80+ engineering team solves complex operational challenges.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
              Explore anonymized reference architectures documenting operational bottlenecks, system design choices,
              production tech stacks, and deliverables engineered under mutual NDA for US, UK, European, UAE, and
              APAC organizations.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Discuss a Similar Build <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                Estimate Your Cost
              </Link>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <div className="mb-12">
          <AnnotatedBlueprintSvg
            eyebrow="Production Case Blueprints"
            title="Verified Engineering Architectures Across Regulated & High-Scale Workloads"
            layers={[
              "Next.js & Mobile Clients",
              "AI Agents & ERP Core",
              "PostgreSQL & Cloud VPC",
              "Automated QA & Observability",
            ]}
            imageSrc="/images/case-ecommerce.svg"
          />
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {industries.map((ind) => {
            const active = selectedIndustry === ind
            return (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`sg-tag cursor-pointer transition-colors ${
                  active ? "bg-[#e01e1e] text-white" : "hover:border-[#e01e1e]"
                }`}
                style={active ? { background: "#e01e1e", color: "#fff" } : undefined}
              >
                {ind}
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filtered.map((study) => (
            <article key={study.slug} className="group sg-glass sg-glass-hover overflow-hidden flex flex-col">
              <div className="relative h-48 bg-gradient-to-br from-[#FAFAF7] via-white to-[#FFF5F6] border-b border-black/[0.06]">
                <Image src={study.image} alt={study.title} fill className="object-contain p-3" />
                <div className="absolute top-3 left-3">
                  <span className="sg-tag bg-white/95 text-[#e01e1e] text-[11px]">{study.industry}</span>
                </div>
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-[#6b6b6b]">{study.clientCountry}</div>
                  <h2 className="text-lg font-semibold text-[#111111] group-hover:text-[#e01e1e] transition-colors">
                    <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
                  </h2>
                  <p className="text-xs text-[#4a4a4a] leading-relaxed">{study.problem}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {study.stack.slice(0, 4).map((t) => (
                      <span key={t} className="sg-tag text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e01e1e] pt-3 border-t border-black/5"
                >
                  Inspect Architecture <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="case_studies_hub" />
      </div>
    </StudioPage>
  )
}
