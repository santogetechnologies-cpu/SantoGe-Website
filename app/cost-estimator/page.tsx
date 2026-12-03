"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Calculator, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg, ConversionCostRadialSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { trackConversionEvent } from "@/lib/analytics"

const projectTypes = [
  { id: "Custom Software", label: "Custom Software / SaaS", baseMin: 18, baseMax: 35, weeks: [8, 16] },
  { id: "AI Solution", label: "AI Agent / RAG / ML System", baseMin: 14, baseMax: 30, weeks: [6, 12] },
  { id: "ERP Development", label: "Custom ERP Development", baseMin: 30, baseMax: 65, weeks: [14, 26] },
  { id: "Web or Mobile App", label: "Web & Mobile Application", baseMin: 15, baseMax: 32, weeks: [8, 14] },
  { id: "Hire Developers", label: "Dedicated Engineering Pod", baseMin: 10, baseMax: 24, weeks: [2, 4] },
]

const platformOptions = [
  { id: "Web Portal", addMin: 4, addMax: 8 },
  { id: "iOS App", addMin: 6, addMax: 12 },
  { id: "Android App", addMin: 6, addMax: 12 },
  { id: "Executive BI Dashboard", addMin: 4, addMax: 9 },
]

const featureOptions = [
  { id: "AI Copilot / RAG Knowledge Search", addMin: 6, addMax: 12 },
  { id: "ERP / CRM / Legacy API Integration", addMin: 4, addMax: 10 },
  { id: "Role-Based Access & SSO / SOC2 Hardening", addMin: 3, addMax: 7 },
  { id: "Stripe / Multi-Currency Billing", addMin: 3, addMax: 6 },
  { id: "Automated QA & CI/CD Cloud Pipeline", addMin: 3, addMax: 6 },
]

const complexities = [
  { id: "MVP / Launch", mult: 0.85, desc: "Core high-ROI features to validate users quickly" },
  { id: "Growth / Production", mult: 1.0, desc: "Multi-role scale, integrations & automated testing" },
  { id: "Enterprise / Regulated", mult: 1.45, desc: "High concurrency, strict audit trails & compliance" },
]

export default function CostEstimatorPage() {
  const [selectedType, setSelectedType] = useState(projectTypes[0].id)
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["Web Portal"])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["Automated QA & CI/CD Cloud Pipeline"])
  const [complexity, setComplexity] = useState(complexities[1].id)

  const toggleItem = (list: string[], setter: (v: string[]) => void, id: string) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
    trackConversionEvent("cost_estimate", { selection: id })
  }

  const calculation = useMemo(() => {
    const base = projectTypes.find((p) => p.id === selectedType) || projectTypes[0]
    const mult = (complexities.find((c) => c.id === complexity) || complexities[1]).mult
    const pAddMin = platformOptions
      .filter((p) => selectedPlatforms.includes(p.id))
      .reduce((acc, p) => acc + p.addMin, 0)
    const pAddMax = platformOptions
      .filter((p) => selectedPlatforms.includes(p.id))
      .reduce((acc, p) => acc + p.addMax, 0)
    const fAddMin = featureOptions
      .filter((f) => selectedFeatures.includes(f.id))
      .reduce((acc, f) => acc + f.addMin, 0)
    const fAddMax = featureOptions
      .filter((f) => selectedFeatures.includes(f.id))
      .reduce((acc, f) => acc + f.addMax, 0)

    const minUsd = Math.round((base.baseMin + pAddMin + fAddMin) * mult)
    const maxUsd = Math.round((base.baseMax + pAddMax + fAddMax) * mult)
    const minWeeks = Math.max(2, Math.round(base.weeks[0] * mult))
    const maxWeeks = Math.max(minWeeks + 2, Math.round(base.weeks[1] * mult))

    return {
      rangeLabel: `$${minUsd}k – $${maxUsd}k USD (indicative)`,
      timelineLabel: `${minWeeks} – ${maxWeeks} weeks`,
    }
  }, [selectedType, selectedPlatforms, selectedFeatures, complexity])

  return (
    <StudioPage watermark="ESTIMATOR">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-5 mb-14">
            <StudioEyebrow>01 — Interactive Budget Calculator</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Estimate your software or AI build cost in 60 seconds.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
              <strong>Answer-first summary:</strong> UK-registered SantoGe delivers from our 80+ engineer India
              delivery centre. Configure your scope below for an indicative budget range, then request an itemized
              architecture breakdown under NDA.
            </p>
          </div>
        </StudioReveal>

        <TrustStrip />

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-7 sg-glass p-7 sm:p-10 space-y-8">
            <div className="space-y-3">
              <span className="sg-mono block text-[#e01e1e]">01 — Select Project Type</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectTypes.map((item) => {
                  const active = selectedType === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedType(item.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        active ? "bg-[#e01e1e] text-white border-[#e01e1e]" : "bg-white border-black/10 hover:border-[#e01e1e]"
                      }`}
                    >
                      <strong className="block text-sm">{item.label}</strong>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="sg-mono block text-[#e01e1e]">02 — Target Platforms</span>
              <div className="flex flex-wrap gap-2.5">
                {platformOptions.map((item) => {
                  const active = selectedPlatforms.includes(item.id)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(selectedPlatforms, setSelectedPlatforms, item.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                        active ? "bg-[#111111] text-white border-[#111111]" : "bg-white border-black/15"
                      }`}
                    >
                      {item.id}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="sg-mono block text-[#e01e1e]">03 — Key Capabilities &amp; Security</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featureOptions.map((item) => {
                  const active = selectedFeatures.includes(item.id)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(selectedFeatures, setSelectedFeatures, item.id)}
                      className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors ${
                        active ? "bg-[#e01e1e]/10 border-[#e01e1e] text-[#111111]" : "bg-white border-black/10"
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${active ? "text-[#e01e1e]" : "text-black/20"}`} />
                      <span>{item.id}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="sg-mono block text-[#e01e1e]">04 — Scale &amp; Complexity</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {complexities.map((c) => {
                  const active = complexity === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setComplexity(c.id)}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-colors ${
                        active ? "bg-[#111111] text-white border-[#111111]" : "bg-white border-black/10"
                      }`}
                    >
                      <strong className="block text-xs mb-1">{c.id}</strong>
                      <span className={`text-[11px] leading-snug block ${active ? "text-white/80" : "text-[#555]"}`}>
                        {c.desc}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Live Output & Lead Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sg-glass p-7 sm:p-8 border-[#e01e1e]/25 space-y-5">
              <div className="flex items-center justify-between">
                <span className="sg-mono text-[#e01e1e] flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" /> Indicative Scope Output
                </span>
                <span className="sg-tag">100% IP Ownership</span>
              </div>

              <div>
                <span className="text-xs text-[#6b6b6b] block">Estimated Investment Band</span>
                <div className="text-3xl sm:text-4xl font-semibold text-[#111111] mt-1">{calculation.rangeLabel}</div>
                <span className="text-xs text-[#6b6b6b] mt-1 block">
                  Estimated Delivery: <strong className="text-[#e01e1e]">{calculation.timelineLabel}</strong> · Scoped to exact APIs &amp; workflows
                </span>
              </div>

              <div className="pt-3 border-t border-black/10 text-xs text-[#4a4a4a] space-y-1.5">
                <p>Included by default: UI/UX wireframes, automated QA, DevOps CI/CD setup, weekly sprint demos.</p>
                <Link href="/pricing" className="text-[#e01e1e] font-semibold hover:underline inline-block">
                  Compare Fixed-Price vs Dedicated Team Pricing →
                </Link>
              </div>
            </div>

            <MultiStepEnquiryForm
              compact
              defaultService={selectedType}
              estimateRange={`${calculation.rangeLabel} | ${calculation.timelineLabel}`}
              sourceLabel="cost_estimator"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-14 items-stretch">
          <div className="lg:col-span-5">
            <ConversionCostRadialSvg />
          </div>
          <div className="lg:col-span-7">
            <AnnotatedBlueprintSvg
              eyebrow="Cost & Milestone Breakdown"
              title="How Your Estimated Budget Translates Into Production Deliverables"
              layers={[
                "Scope & Wireframe Signoff",
                "Core App & AI Modules",
                "QA, Security & Load Tests",
                "Zero-Downtime Cloud Launch",
              ]}
              imageSrc="/images/blog-business-analytics.svg"
            />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
