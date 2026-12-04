"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { HeroOrbitalVisualSvg } from "@/components/animated-visuals"
import { solutionsData } from "@/lib/solutions-data"

export default function SolutionsHubPage() {
  return (
    <StudioPage watermark="SOLUTIONS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — Vertical &amp; Problem Blueprints</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Domain-calibrated software &amp; AI systems built for measurable operational ROI.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                <strong>Answer-first overview:</strong> Explore production architecture patterns delivered by our
                UK-registered entity and 80-person India engineering hub across Healthcare, FinTech, E-Commerce ERP,
                Manufacturing, Legacy Modernization, and Private Enterprise RAG.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#estimate" className="sg-pill-btn">
                  Get Solution Estimate <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/free-architecture-audit" className="sg-pill-btn-outline">
                  Claim Free Architecture Audit
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="Enterprise Architecture Blueprints"
                title="Healthcare, FinTech, Supply Chain & RAG Systems"
                nodes={["HIPAA / FHIR", "FCA / FINTECH", "Private RAG", "Supply Chain ERP"]}
                footerLeft="Verified Blueprints"
                footerRight="Sovereign VPC Deployments"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="Solutions"
          headline="Industry software that fits how your business actually works."
          sub="Domain workflows, compliance controls and integrations, delivered as products your teams enjoy using."
          backdrop="SOLVE"
          tone="dark"
          stats={[{ value: "10", label: "industries" }, { value: "GDPR", label: "HIPAA · SOC 2" }, { value: "100%", label: "IP yours" }]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {solutionsData.map((sol, idx) => (
            <article key={sol.slug} className="group sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="sg-mono text-[#e01e1e]">0{idx + 1} · {sol.sector}</span>
                <h2 className="text-xl font-semibold text-[#111111] group-hover:text-[#e01e1e] transition-colors">
                  <Link href={`/solutions/${sol.slug}`}>{sol.h1.split(" — ")[0]}</Link>
                </h2>
                <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{sol.answerFirst}</p>
                <ul className="space-y-1.5 pt-1">
                  {sol.architectureModules.slice(0, 2).map((m) => (
                    <li key={m.title} className="flex items-start gap-2 text-xs text-[#3a3a3a]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e] mt-0.5 shrink-0" />
                      <span>{m.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                <span className="text-xs text-[#6b6b6b]">{sol.timeline}</span>
                <Link href={`/solutions/${sol.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#e01e1e]">
                  Architecture &amp; Stack <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="solutions_hub" />
      </div>
    </StudioPage>
  )
}
