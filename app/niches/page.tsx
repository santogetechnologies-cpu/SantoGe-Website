"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { HeroOrbitalVisualSvg } from "@/components/animated-visuals"
import { nicheDetails } from "@/lib/niches-data"

export default function NichesHubPage() {
  return (
    <StudioPage watermark="NICHES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
          <div className="lg:col-span-7 space-y-6">
            <StudioEyebrow>Specialized High-Demand Capabilities</StudioEyebrow>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
              Complex engineering niches where generalist agencies fall short.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
              From EU AI Act VPC RAG and enterprise MCP agent integrations to Excel-to-Cloud ERP migrations and SOC 2 SaaS
              hardening — our 80-person team solves high-urgency bottlenecks cleanly under NDA.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Scope Your Niche Project <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/us" className="sg-pill-btn-outline">
                Explore US / UK / UAE Hubs
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroOrbitalVisualSvg
              eyebrow="14 High-Complexity Niches"
              title="MCP Servers, HL7/FHIR, SOC 2 & Legacy Rescue"
              nodes={["MCP Tool Servers", "HL7 / FHIR APIs", "SOC 2 Multi-Tenant", "Legacy ERP Rescue"]}
              footerLeft="Specialist Engineering"
              footerRight="Zero Copy-Paste Contractors"
            />
          </div>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {nicheDetails.map((niche) => (
            <article key={niche.slug} className="group sg-glass sg-glass-hover p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="sg-mono text-[#e01e1e] text-[10.5px] block">{niche.nicheTag}</span>
                <h2 className="text-lg font-semibold text-[#111111] group-hover:text-[#e01e1e] transition-colors">
                  <Link href={`/niches/${niche.slug}`}>{niche.h1.split(" — ")[0]}</Link>
                </h2>
                <p className="text-xs text-[#4a4a4a] leading-relaxed line-clamp-3">{niche.answerFirst}</p>
                <div className="flex items-start gap-1.5 text-[11px] text-[#3a3a3a] pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{niche.timeline}</span>
                </div>
              </div>
              <Link href={`/niches/${niche.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#e01e1e] pt-3 border-t border-black/10">
                Blueprint &amp; Quote <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="niches_hub" />
      </div>
    </StudioPage>
  )
}
