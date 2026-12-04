"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"
import { AnnotatedBlueprintSvg, SprintRoadmapSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { solutionsBySlug } from "@/lib/solutions-data"

export default function SolutionDetailPage({ params }: { params: { slug: string } }) {
  const sol = solutionsBySlug[params.slug]
  if (!sol) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Solution not found</h1>
          <Link href="/solutions" className="sg-pill-btn">
            View All Solutions
          </Link>
        </div>
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="ARCHITECTURE">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/solutions" className="hover:text-[#e01e1e]">
            Solutions
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111]">{sol.sector}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 space-y-6">
            <StudioEyebrow>{sol.sector} Blueprint</StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">{sol.h1}</h1>
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
              <strong className="text-[#111111] block mb-1">Answer-First Overview</strong>
              {sol.answerFirst}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/free-architecture-audit" className="sg-pill-btn">
                Request Free Architecture Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                60s Cost Estimator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MultiStepEnquiryForm compact sourceLabel={`hero_solution_${sol.slug}`} />
          </div>
        </div>

        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-14">
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Indicative Budget Range</span>
            <p className="text-sm font-semibold">{sol.indicativeRange}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Delivery Timeline</span>
            <p className="text-sm font-semibold">{sol.timeline}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Security &amp; Governance</span>
            <p className="text-sm font-semibold">{sol.complianceNote}</p>
          </div>
        </div>

        <TrustStrip />

        <ProductPreview
          kind={interfaceForScene(sceneFor(params.slug))}
          title={`What a ${sol.sector} platform looks like in production`}
          intro={"Real-time operations, clean data flows and audit-ready controls, designed around how your teams work."}
          points={["Role-based dashboards wired to your real data", "Automated tests and zero-downtime releases from day one", "Integrations with the tools your team already uses", "100% of the source code and IP in your own repositories"]}
        />

        <div className="space-y-6 mb-14">
          <AnnotatedBlueprintSvg
            eyebrow="Sector Architecture Blueprint"
            title="Reference Cloud, AI & Integration Stack"
            layers={sol.stack.slice(0, 4)}
            imageSrc="/images/blog-transformation.svg"
          />
          <SprintRoadmapSvg />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5 sg-glass p-8 space-y-5">
            <StudioEyebrow>02 — Operational Bottlenecks</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Problems we eliminate</h2>
            <ul className="space-y-3">
              {sol.painPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-[#3a3a3a]">
                  <ShieldAlert className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-black/10">
              <span className="sg-mono block mb-2">Core Stack</span>
              <div className="flex flex-wrap gap-1.5">
                {sol.stack.map((t) => (
                  <span key={t} className="sg-tag text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 sg-glass p-8 space-y-5">
            <StudioEyebrow>03 — Engineered Modules</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Production architecture deliverables</h2>
            <div className="space-y-4">
              {sol.architectureModules.map((mod) => (
                <div key={mod.title} className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <strong className="flex items-center gap-2 text-sm text-[#111111]">
                    <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0" />
                    {mod.title}
                  </strong>
                  <p className="text-xs sm:text-sm text-[#4a4a4a] pl-6">{mod.detail}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link href={`/services/${sol.relatedServiceSlug}`} className="sg-tag hover:text-[#e01e1e]">
                Parent Engineering Service →
              </Link>
              <Link href={`/case-studies/${sol.relatedCaseSlug}`} className="sg-tag hover:text-[#e01e1e]">
                Related Case Study →
              </Link>
              <Link href="/compare" className="sg-tag hover:text-[#e01e1e]">
                Build vs Buy Comparisons →
              </Link>
            </div>
          </div>
        </div>

        <FaqSection eyebrow="04 — Solution FAQs" heading={`${sol.sector} Questions`} items={sol.faqs} />

        <MultiStepEnquiryForm sourceLabel={`solution_${sol.slug}`} />
      </div>
    </StudioPage>
  )
}
