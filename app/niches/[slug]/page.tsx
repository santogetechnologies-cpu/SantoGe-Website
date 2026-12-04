"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"
import { AnnotatedBlueprintSvg, ArchitecturePipelineSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { nicheDetailsBySlug } from "@/lib/niches-data"

export default function NicheDetailPage({ params }: { params: { slug: string } }) {
  const niche = nicheDetailsBySlug[params.slug]
  if (!niche) {
    return (
      <StudioPage watermark="404">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="text-3xl font-semibold">Niche solution not found</h1>
          <Link href="/niches" className="sg-pill-btn">
            Explore All Niches
          </Link>
        </div>
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="SPECIALIST">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/niches" className="hover:text-[#e01e1e]">
            Specialist Niches
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111]">{niche.nicheTag}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 space-y-6">
            <StudioEyebrow>{niche.nicheTag}</StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">{niche.h1}</h1>
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
              <strong className="text-[#111111] block mb-1">Answer-First Overview</strong>
              {niche.answerFirst}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/free-architecture-audit" className="sg-pill-btn">
                Free 1-Page Architecture Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                60s Cost Estimator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MultiStepEnquiryForm compact sourceLabel={`hero_niche_${niche.slug}`} />
          </div>
        </div>

        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-14">
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Indicative Investment</span>
            <p className="text-sm font-semibold">{niche.indicativeBudget}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Typical Rollout</span>
            <p className="text-sm font-semibold">{niche.timeline}</p>
          </div>
          <div className="p-6 space-y-1">
            <span className="sg-mono text-[#e01e1e]">Legal &amp; Delivery</span>
            <p className="text-sm font-semibold">UK-Registered · Mutual NDA · 80+ India Hub</p>
          </div>
        </div>

        <TrustStrip />

        <ProductPreview
          kind={interfaceForScene(sceneFor(params.slug))}
          title={"Specialist software, shipped to production"}
          intro={"Domain-specific workflows, compliance controls and integrations, delivered as a product your operators enjoy using."}
          points={["Role-based dashboards wired to your real data", "Automated tests and zero-downtime releases from day one", "Integrations with the tools your team already uses", "100% of the source code and IP in your own repositories"]}
        />

        <div className="space-y-6 mb-14">
          <AnnotatedBlueprintSvg
            eyebrow="Niche System Architecture"
            title="Specialized Domain Workflows & Core Stack"
            layers={niche.stack.slice(0, 4)}
            imageSrc="/images/blog-software-development.svg"
          />
          <ArchitecturePipelineSvg />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5 sg-glass p-8 space-y-5">
            <StudioEyebrow>02 — Urgent Bottlenecks</StudioEyebrow>
            <h2 className="text-2xl font-semibold">What triggers buyers to call us</h2>
            <ul className="space-y-3">
              {niche.urgentProblems.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-[#3a3a3a]">
                  <ShieldAlert className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-black/10">
              <span className="sg-mono block mb-2">Verified Stack</span>
              <div className="flex flex-wrap gap-1.5">
                {niche.stack.map((t) => (
                  <span key={t} className="sg-tag text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 sg-glass p-8 space-y-5">
            <StudioEyebrow>03 — Execution Plan</StudioEyebrow>
            <h2 className="text-2xl font-semibold">How we deliver safely</h2>
            <div className="space-y-4">
              {niche.architecturePlan.map((item) => (
                <div key={item.step} className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <strong className="flex items-center gap-2 text-sm text-[#111111]">
                    <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0" />
                    {item.step}
                  </strong>
                  <p className="text-xs sm:text-sm text-[#4a4a4a] pl-6">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link href={`/services/${niche.relatedServiceSlug}`} className="sg-tag hover:text-[#e01e1e]">
                Core Engineering Service →
              </Link>
              <Link href="/rfp-scope-generator" className="sg-tag hover:text-[#e01e1e]">
                Generate RFP Brief →
              </Link>
            </div>
          </div>
        </div>

        <FaqSection eyebrow="04 — Specialist FAQs" heading={`${niche.nicheTag} Questions`} items={niche.faqs} />

        <MultiStepEnquiryForm sourceLabel={`niche_${niche.slug}`} />
      </div>
    </StudioPage>
  )
}
