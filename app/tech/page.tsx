"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { HeroOrbitalVisualSvg } from "@/components/animated-visuals"
import { techPractices } from "@/lib/tech-data"

export default function TechHubPage() {
  return (
    <StudioPage watermark="STACK">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
          <div className="lg:col-span-7 space-y-6">
            <StudioEyebrow>01 — Core Engineering Stacks</StudioEyebrow>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
              Proven technology stacks engineered for reliability &amp; clean IP transfer.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
              Every system built by our 80-person India delivery centre under UK corporate governance relies on
              battle-tested, strongly typed stacks that any senior team can maintain effortlessly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Get Stack Estimate <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/rfp-scope-generator" className="sg-pill-btn-outline">
                Generate RFP Scope
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroOrbitalVisualSvg
              eyebrow="Production Technology Stack"
              title="Next.js, Python, Node.js, Flutter & Cloud VPC"
              nodes={["Next.js / React", "Python / FastAPI", "AWS / Azure IaC", "PostgreSQL / pgvector"]}
              footerLeft="Zero Vendor Lock-In"
              footerRight="Typed Code + Playwright CI"
            />
          </div>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {techPractices.map((tech, idx) => (
            <div key={tech.slug} className="sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="sg-mono text-[#e01e1e]">0{idx + 1} · Stack Practice</span>
                <h2 className="text-xl font-semibold text-[#111111]">
                  <Link href={`/tech/${tech.slug}`} className="hover:text-[#e01e1e]">
                    {tech.name}
                  </Link>
                </h2>
                <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{tech.answerFirst}</p>
                <ul className="space-y-1.5 pt-1">
                  {tech.architectureStandards.slice(0, 2).map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-[#3a3a3a]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e] mt-0.5 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={`/tech/${tech.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e01e1e] pt-3 border-t border-black/10">
                Standards &amp; Use Cases <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="tech_hub" />
      </div>
    </StudioPage>
  )
}
