"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg, ArchitecturePipelineSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { serviceDetails } from "@/lib/services-data"
import { servicesFaqs } from "@/lib/faq-data"

const hireShortcuts = [
  { label: "Hire AI/ML Engineers", href: "/hire-developers/ai-ml-engineers" },
  { label: "Hire Python Developers", href: "/hire-developers/python-developers" },
  { label: "Hire React Developers", href: "/hire-developers/react-developers" },
  { label: "Hire Node.js Developers", href: "/hire-developers/nodejs-developers" },
  { label: "Hire Flutter Developers", href: "/hire-developers/flutter-developers" },
  { label: "Hire Dedicated Dev Teams", href: "/hire-developers/dedicated-team" },
]

export default function ServicesIndustriesPage() {
  return (
    <StudioPage watermark="CAPABILITIES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-14">
            <StudioEyebrow>01 — Engineering &amp; Industry Matrix</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[0.98] tracking-tight">
              Custom software, AI &amp; ERP systems — engineered for global sectors.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
              <strong>Answer-first overview:</strong> Backed by our UK-registered entity and 80+ engineers in India,
              SantoGe builds full-cycle digital products, custom ERPs, AI integrations, and dedicated pods across
              healthcare, finance, retail, manufacturing, and SaaS.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Get a Free Estimate <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                Open Cost Estimator
              </Link>
              <Link href="/industries" className="sg-pill-btn-outline">
                View All Industries
              </Link>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16 items-stretch">
          <div className="lg:col-span-7">
            <AnnotatedBlueprintSvg
              eyebrow="Unified Capability Architecture"
              title="Full-Lifecycle Engineering Across Web, Mobile, AI & ERP"
              layers={[
                "Product UI & Design Systems",
                "AI Agents & API Orchestration",
                "Cloud, ERP & Data Lakes",
                "UK Governance & 24/7 SRE",
              ]}
              imageSrc="/images/blog-software-collaboration.svg"
            />
          </div>
          <div className="lg:col-span-5">
            <ArchitecturePipelineSvg />
          </div>
        </div>

        {/* Services Deep Index */}
        <div className="mb-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <StudioEyebrow>02 — Services</StudioEyebrow>
              <h2 className="text-3xl font-semibold">Dedicated Engineering Practices</h2>
            </div>
            <Link href="/services" className="sg-mono text-[#e01e1e] hover:underline">
              Full Services Overview →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceDetails.map((s, i) => (
              <div key={s.slug} className="sg-glass p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="sg-mono text-[#e01e1e]">0{i + 1} · {s.timelineRange}</span>
                  <h3 className="text-xl font-semibold text-[#111111]">
                    <Link href={`/services/${s.slug}`} className="hover:text-[#e01e1e] transition-colors">
                      {s.eyebrow.split("— ")[1]}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{s.answerFirst}</p>
                </div>
                <div className="pt-3 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs text-[#6b6b6b]">{s.startingTeam.split(",")[0]}</span>
                  <Link href={`/services/${s.slug}`} className="text-xs font-semibold text-[#e01e1e] inline-flex items-center gap-1">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hire Engineers Cross-Links */}
        <div className="sg-glass p-8 sm:p-10 mb-16 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <StudioEyebrow>03 — Staff Augmentation</StudioEyebrow>
              <h2 className="text-2xl font-semibold mt-1">Need specialized developers directly on your team?</h2>
            </div>
            <Link href="/hire-developers" className="sg-pill-btn text-xs shrink-0">
              Hire Developers Hub <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {hireShortcuts.map((item) => (
              <Link key={item.href} href={item.href} className="p-4 rounded-xl bg-white border border-black/10 hover:border-[#e01e1e] flex items-center justify-between text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e]" />
                  {item.label}
                </span>
                <ArrowRight className="w-4 h-4 text-[#e01e1e]" />
              </Link>
            ))}
          </div>
        </div>

        <FaqSection eyebrow="04 — FAQs" heading="Engagement & Delivery Questions" items={servicesFaqs} />

        <MultiStepEnquiryForm sourceLabel="services_industries_page" />
      </div>
    </StudioPage>
  )
}
