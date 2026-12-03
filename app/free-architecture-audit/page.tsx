"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const auditDeliverables = [
  "Bottleneck & Legacy Risk Diagnosis (database, APIs, auth & frontend Core Web Vitals)",
  "Build-vs-Buy & AI Opportunity Matrix showing which workflows justify custom code vs SaaS",
  "Realistic Phase 1 Budget Tier, Team Composition (out of 80+ staff) & Sprint Timeline",
  "Cloud Security & Cost Optimization Checklist across AWS, Azure, or GCP",
]

export default function FreeArchitectureAuditPage() {
  return (
    <StudioPage watermark="AUDIT">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-12">
            <StudioEyebrow>Zero-Obligation Executive Offer</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Get a Free 1-Page Software, AI &amp; Cloud Architecture Audit.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
              <strong>Answer-first overview:</strong> Before committing $15k–$100k+ to custom software or AI systems,
              have a Principal Architect from our 80-person studio review your requirements under mutual NDA and return
              a practical 1-page technical roadmap and budget range.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Claim My Free Audit <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                Or Run Cost Calculator First
              </Link>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <div className="mb-12">
          <AnnotatedBlueprintSvg
            eyebrow="48-Hour Annotated Audit Deliverable"
            title="Four-Layer Code, AI, Database & Cloud Bottleneck Map"
            layers={[
              "UI & Core Web Vitals",
              "API & AI Guardrail Audit",
              "Query & Schema Profiling",
              "Cloud IAM & Cost Trim",
            ]}
            imageSrc="/images/blog-data-analysis.svg"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-5 sg-glass p-8 space-y-5">
            <div className="flex items-center gap-2 text-[#e01e1e]">
              <FileCheck2 className="w-5 h-5" />
              <StudioEyebrow>What You Receive</StudioEyebrow>
            </div>
            <h2 className="text-2xl font-semibold">Zero sales pitch. Pure engineering clarity.</h2>
            <ul className="space-y-3.5">
              {auditDeliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#3a3a3a] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-black/10 space-y-2 text-xs text-[#4a4a4a]">
              <p>Mutual NDA signed upfront upon checkbox selection. Zero obligation to hire afterward.</p>
              <Link href="/compare" className="text-[#e01e1e] font-semibold hover:underline block">
                Compare Outsourcing &amp; Pricing Trade-Offs →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MultiStepEnquiryForm sourceLabel="free_architecture_audit" />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
