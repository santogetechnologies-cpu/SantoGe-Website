"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { caseStudiesBySlug } from "@/lib/case-studies-data"

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  const study = caseStudiesBySlug[params.slug]

  if (!study) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Case study not found</h1>
          <Link href="/case-studies" className="sg-pill-btn">
            Back to Case Studies
          </Link>
        </div>
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="DELIVERY">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/case-studies" className="hover:text-[#e01e1e]">
            Case Studies
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111] truncate">{study.title}</span>
        </nav>

        <div className="space-y-5 mb-10">
          <StudioEyebrow>{study.industry}</StudioEyebrow>
          <h1 className="text-3xl sm:text-5xl font-semibold leading-tight tracking-tight">{study.title}</h1>
          <div className="flex flex-wrap gap-2">
            <span className="sg-tag">{study.clientDescriptor}</span>
            <span className="sg-tag">Region: {study.clientCountry}</span>
            <span className="sg-tag">Cadence: {study.timeline}</span>
          </div>
        </div>

        <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-black/[0.06] bg-gradient-to-br from-[#FAFAF7] via-white to-[#FFF5F6] mb-12">
          <Image src={study.image} alt={study.title} fill className="object-contain p-4" />
        </div>

        <TrustStrip />

        <ProductPreview
          kind={interfaceForScene(sceneFor(params.slug))}
          title={"The kind of interface we hand over"}
          intro={"Representative example of the dashboards and tooling delivered on engagements like this one."}
          points={["Role-based dashboards wired to your real data", "Automated tests and zero-downtime releases from day one", "Integrations with the tools your team already uses", "100% of the source code and IP in your own repositories"]}
        />

        <div className="mb-10">
          <AnnotatedBlueprintSvg
            eyebrow="Delivered System Architecture"
            title="Production Topology & Verified Stack Layers"
            layers={study.stack.slice(0, 4)}
            imageSrc="/images/case-marketing.svg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="sg-glass p-7 space-y-3">
            <span className="sg-mono text-[#e01e1e] block">01 — Problem Statement</span>
            <h2 className="text-xl font-semibold">Business challenge</h2>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">{study.problem}</p>
          </div>
          <div className="sg-glass p-7 space-y-3">
            <span className="sg-mono text-[#e01e1e] block">02 — Engineered Solution</span>
            <h2 className="text-xl font-semibold">Architecture &amp; execution</h2>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">{study.solution}</p>
          </div>
        </div>

        <div className="sg-glass p-8 mb-10 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="sg-mono text-[#e01e1e] block mb-2">03 — Tech Stack</span>
              <div className="flex flex-wrap gap-2">
                {study.stack.map((t) => (
                  <span key={t} className="sg-tag text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="sg-mono text-[#e01e1e] block mb-2">04 — Delivery Pod</span>
              <p className="text-sm font-medium text-[#111111]">{study.team}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 space-y-2.5">
            <span className="sg-mono text-[#e01e1e] block">05 — Key System Deliverables</span>
            <ul className="space-y-2">
              {study.deliverablesCompleted.map((res) => (
                <li key={res} className="flex items-start gap-2 text-sm text-[#3a3a3a]">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={`/services/${study.relatedServiceSlug}`} className="sg-pill-btn-outline text-xs">
              Explore This Service Track <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/pricing" className="sg-pill-btn-outline text-xs">
              See Pricing Models
            </Link>
          </div>
        </div>

        <MultiStepEnquiryForm sourceLabel={`case_study_${study.slug}`} />
      </div>
    </StudioPage>
  )
}
