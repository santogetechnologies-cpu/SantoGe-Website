"use client"

import type React from "react"
import { useMemo, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Calendar,
  CheckCircle2,
  Download,
  Loader2,
  Lock,
  Sparkles,
} from "lucide-react"
import { getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"

const WEB3FORMS_KEY = "f8a5aa5a-9060-46de-bef6-cea11428b474"

const PROJECT_TYPES = [
  { id: "saas", label: "SaaS / Custom Web App", baseMin: 18000, baseMax: 38000, baseWeeks: 10 },
  { id: "ai", label: "Custom AI / RAG / Agents", baseMin: 16000, baseMax: 36000, baseWeeks: 8 },
  { id: "erp", label: "Custom ERP / Operations System", baseMin: 28000, baseMax: 65000, baseWeeks: 14 },
  { id: "mobile", label: "Mobile App (iOS & Android)", baseMin: 20000, baseMax: 44000, baseWeeks: 12 },
  { id: "team", label: "Dedicated US-Overlap Squad", baseMin: 10200, baseMax: 16800, baseWeeks: 4 },
]

const PLATFORMS = [
  { id: "web", label: "Web Browser + Admin Dashboard", multiplier: 1.0, addWeeks: 0 },
  { id: "ios-android", label: "iOS & Android Native / Flutter", multiplier: 1.15, addWeeks: 2 },
  { id: "multi", label: "Web + Mobile + Partner APIs", multiplier: 1.45, addWeeks: 4 },
  { id: "cloud", label: "Cloud Modernization / Microservices", multiplier: 1.25, addWeeks: 3 },
]

const FEATURES = [
  { id: "auth", label: "SSO / Multi-Tenant RBAC Auth", addMin: 2200, addMax: 4500, addWeeks: 1 },
  { id: "billing", label: "Stripe / ACH Subscription Billing", addMin: 2500, addMax: 5000, addWeeks: 1 },
  { id: "ai", label: "OpenAI / Claude RAG Workflows", addMin: 4500, addMax: 9500, addWeeks: 2 },
  { id: "integrations", label: "Legacy ERP / CRM / EDI Sync", addMin: 4000, addMax: 9000, addWeeks: 2 },
  { id: "analytics", label: "Real-Time BI Dashboards & Exports", addMin: 3000, addMax: 6500, addWeeks: 1.5 },
  { id: "compliance", label: "HIPAA / SOC2 / Audit Logging", addMin: 4500, addMax: 8500, addWeeks: 2 },
]

const COMPLEXITIES = [
  { id: "mvp", label: "Focused MVP Launch", desc: "Core workflows only, rapid US launch", factor: 0.85, addWeeks: 0 },
  { id: "growth", label: "Production Growth Release", desc: "Polished UX, APIs, QA automation", factor: 1.15, addWeeks: 3 },
  { id: "enterprise", label: "Enterprise Multi-Region Scale", desc: "High-availability, SSO, deep integrations", factor: 1.5, addWeeks: 6 },
]

function formatUsd(n: number): string {
  return "$" + Math.round(n / 500) * 500 >= 1000
    ? "$" + (Math.round(n / 500) * 500).toLocaleString("en-US")
    : "$" + Math.round(n).toLocaleString("en-US")
}

export default function UsCostCalculatorWidget({
  contextLabel = "US Software Project",
  defaultProjectId = "saas",
}: {
  contextLabel?: string
  defaultProjectId?: string
}) {
  const initialProject = PROJECT_TYPES.some((p) => p.id === defaultProjectId) ? defaultProjectId : "saas"
  const [step, setStep] = useState(1)
  const [projectType, setProjectType] = useState(initialProject)
  const [platform, setPlatform] = useState("web")
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["auth", "billing"])
  const [complexity, setComplexity] = useState("growth")

  const [workEmail, setWorkEmail] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const calc = useMemo(() => {
    const p = PROJECT_TYPES.find((x) => x.id === projectType) || PROJECT_TYPES[0]
    const pl = PLATFORMS.find((x) => x.id === platform) || PLATFORMS[0]
    const cx = COMPLEXITIES.find((x) => x.id === complexity) || COMPLEXITIES[1]
    const featObjs = FEATURES.filter((f) => selectedFeatures.includes(f.id))

    const featMin = featObjs.reduce((sum, f) => sum + f.addMin, 0)
    const featMax = featObjs.reduce((sum, f) => sum + f.addMax, 0)
    const featWeeks = featObjs.reduce((sum, f) => sum + f.addWeeks, 0)

    const minUsd = (p.baseMin * pl.multiplier + featMin) * cx.factor
    const maxUsd = (p.baseMax * pl.multiplier + featMax) * cx.factor
    const totalWeeksMin = Math.max(4, Math.round(p.baseWeeks + pl.addWeeks + featWeeks * 0.6 + cx.addWeeks))
    const totalWeeksMax = totalWeeksMin + (p.id === "team" ? 2 : 4)

    return {
      projectLabel: p.label,
      platformLabel: pl.label,
      complexityLabel: cx.label,
      featureLabels: featObjs.map((f) => f.label),
      rangeLabel: p.id === "team" ? `${formatUsd(minUsd)} – ${formatUsd(maxUsd)} / mo (3–5 engineers)` : `${formatUsd(minUsd)} – ${formatUsd(maxUsd)} USD`,
      timelineLabel: p.id === "team" ? "1–2 weeks squad onboarding" : `${totalWeeksMin}–${totalWeeksMax} weeks`,
    }
  }, [projectType, platform, selectedFeatures, complexity])

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const cleanEmail = workEmail.trim()
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid US work email address.")
      return
    }
    if (isDisposableEmail(cleanEmail)) {
      setError("Please use your business email address (disposable domains are blocked).")
      return
    }

    setSubmitting(true)
    const utm = getStoredUtmParams()
    const pagePath = typeof window !== "undefined" ? window.location.pathname : "/us"
    const summaryText = `US Calculator Breakdown (${contextLabel}) -> Type: ${calc.projectLabel} | Platform: ${calc.platformLabel} | Complexity: ${calc.complexityLabel} | Features: ${calc.featureLabels.join(", ") || "Core"} | Est USD: ${calc.rangeLabel} | Timeline: ${calc.timelineLabel}`

    try {
      await Promise.allSettled([
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[US Cost Calculator Lead] ${calc.projectLabel} (${calc.rangeLabel}) — ${cleanEmail}`,
            from_name: "SantoGe US Cost Calculator",
            replyto: cleanEmail,
            email: cleanEmail,
            company: companyName.trim() || "US Business Inquiry",
            country: "United States",
            service: calc.projectLabel,
            budget: calc.rangeLabel,
            timeline: calc.timelineLabel,
            landing_page: pagePath,
            utm_source: utm.utm_source || "direct",
            message: summaryText,
          }),
        }),
        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: calc.projectLabel,
            budget: calc.rangeLabel,
            timeline: calc.timelineLabel,
            name: companyName.trim() || cleanEmail.split("@")[0],
            email: cleanEmail,
            company: companyName.trim() || "US Visitor",
            country: "United States",
            message: summaryText,
            ndaRequested: true,
            estimateRange: calc.rangeLabel,
            formType: "us_cost_calculator_widget",
            landingPage: pagePath,
            utm,
          }),
        }),
      ])
    } catch {
      // Allow unlock display even if webhook is slow
    }

    trackConversionEvent("cost_estimate", {
      context: contextLabel,
      estimate_range: calc.rangeLabel,
      project_type: calc.projectLabel,
    })
    setSubmitting(false)
    setUnlocked(true)
  }

  const downloadPdfSummary = () => {
    const content = [
      "SANTOGE TECHNOLOGIES — 2026 US SOFTWARE PROJECT ESTIMATE",
      "=======================================================",
      `Context: ${contextLabel}`,
      `Prepared For: ${companyName || workEmail}`,
      `Email: ${workEmail}`,
      "",
      `1. Project Type: ${calc.projectLabel}`,
      `2. Platforms: ${calc.platformLabel}`,
      `3. Complexity Tier: ${calc.complexityLabel}`,
      `4. Selected Modules: ${calc.featureLabels.join(", ") || "Standard Core Stack"}`,
      "",
      `ESTIMATED USD INVESTMENT: ${calc.rangeLabel}`,
      `ESTIMATED DELIVERY TIMELINE: ${calc.timelineLabel}`,
      "",
      "INCLUDED IN ALL SANTOGE US ENGAGEMENTS:",
      "- Mutual NDA signed prior to technical discovery",
      "- 100% client source-code & IP ownership (UK-registered legal contract)",
      "- 80+ permanent in-house developers, AI/ML engineers, QA & DevOps (India delivery center)",
      "- 4+ hours daily US EST/PST morning standup overlap",
      "- Bi-weekly staging demos + automated Playwright & API QA",
      "",
      "Book EST/PST Architecture Review: https://calendly.com/santoge",
      "Direct Engineering Desk: contact@santoge.com | WhatsApp: +91 7708807942",
    ].join("\n")

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "santoge-us-cost-estimate-2026.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  return (
    <section id="us-cost-calculator" className="sg-glass p-6 sm:p-10 space-y-6 border-black/15">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
            <Calculator className="w-3.5 h-3.5" /> Interactive 5-Step US Cost &amp; Timeline Calculator
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Calculate Your {contextLabel} Investment in USD
          </h2>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded-full bg-black/5 border border-black/10">
          Step {unlocked ? 5 : step} of 5
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
        <div
          className="h-full bg-[#e01e1e] transition-all duration-300"
          style={{ width: `${unlocked ? 100 : (step / 5) * 100}%` }}
        />
      </div>

      {!unlocked && step === 1 && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#111111]">1. What are you building or scaling?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PROJECT_TYPES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setProjectType(item.id)
                  setStep(2)
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  projectType === item.id
                    ? "border-[#e01e1e] bg-[#e01e1e]/[0.05] shadow-sm"
                    : "border-black/10 bg-white/70 hover:border-black/30"
                }`}
              >
                <strong className="block text-sm text-[#111111]">{item.label}</strong>
                <span className="text-xs text-[#4a4a4a]">From {formatUsd(item.baseMin)} USD</span>
              </button>
            ))}
          </div>
          <div className="flex justify-end">
            <button type="button" onClick={() => setStep(2)} className="sg-pill-btn text-xs cursor-pointer">
              Next: Target Platforms <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 2 && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#111111]">2. Select target platforms &amp; deployment scope</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PLATFORMS.map((pl) => (
              <button
                key={pl.id}
                type="button"
                onClick={() => {
                  setPlatform(pl.id)
                  setStep(3)
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  platform === pl.id
                    ? "border-[#e01e1e] bg-[#e01e1e]/[0.05]"
                    : "border-black/10 bg-white/70 hover:border-black/30"
                }`}
              >
                <strong className="block text-sm">{pl.label}</strong>
                <span className="text-xs text-[#4a4a4a]">
                  {pl.addWeeks === 0 ? "Standard timeline" : `+${pl.addWeeks} weeks architecture setup`}
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <button type="button" onClick={() => setStep(1)} className="text-xs font-mono text-[#4a4a4a] hover:text-black inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button type="button" onClick={() => setStep(3)} className="sg-pill-btn text-xs cursor-pointer">
              Next: Core Features <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 3 && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#111111]">3. Select required modules &amp; compliance features</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FEATURES.map((feat) => {
              const active = selectedFeatures.includes(feat.id)
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => toggleFeature(feat.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                    active ? "border-[#e01e1e] bg-[#e01e1e]/[0.05]" : "border-black/10 bg-white/70 hover:border-black/30"
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${active ? "text-[#e01e1e]" : "text-black/25"}`} />
                  <div>
                    <strong className="block text-xs sm:text-sm text-[#111111]">{feat.label}</strong>
                    <span className="text-[11px] text-[#4a4a4a]">+{formatUsd(feat.addMin)} USD est.</span>
                  </div>
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between pt-1">
            <button type="button" onClick={() => setStep(2)} className="text-xs font-mono text-[#4a4a4a] hover:text-black inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button type="button" onClick={() => setStep(4)} className="sg-pill-btn text-xs cursor-pointer">
              Next: Complexity Tier <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 4 && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#111111]">4. Choose target complexity &amp; release depth</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {COMPLEXITIES.map((cx) => (
              <button
                key={cx.id}
                type="button"
                onClick={() => {
                  setComplexity(cx.id)
                  setStep(5)
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  complexity === cx.id
                    ? "border-[#e01e1e] bg-[#e01e1e]/[0.05]"
                    : "border-black/10 bg-white/70 hover:border-black/30"
                }`}
              >
                <strong className="block text-sm">{cx.label}</strong>
                <span className="text-xs text-[#4a4a4a] mt-1 block">{cx.desc}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <button type="button" onClick={() => setStep(3)} className="text-xs font-mono text-[#4a4a4a] hover:text-black inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button type="button" onClick={() => setStep(5)} className="sg-pill-btn text-xs cursor-pointer">
              View Estimate <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 5 && (
        <form onSubmit={handleUnlock} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white/80 rounded-2xl p-5 sm:p-6 border border-black/10">
          <div className="lg:col-span-6 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
              <Lock className="w-3.5 h-3.5" /> Your US Cost &amp; Timeline Estimate Is Ready
            </span>
            <h3 className="text-xl font-semibold text-[#111111]">
              Unlock your instant USD budget range &amp; printable scope breakdown
            </h3>
            <p className="text-xs text-[#4a4a4a] leading-relaxed">
              Configured: <strong>{calc.projectLabel}</strong> · {calc.platformLabel} ·{" "}
              {calc.featureLabels.length} module(s) · {calc.complexityLabel}.
            </p>
            <button type="button" onClick={() => setStep(4)} className="text-xs font-mono text-[#4a4a4a] hover:text-black inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Adjust Selections
            </button>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div>
              <label htmlFor="us-calc-email" className="block text-xs font-medium mb-1">
                Work Email *
              </label>
              <input
                id="us-calc-email"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="alex@youruscompany.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="us-calc-company" className="block text-xs font-medium mb-1">
                Company / City (Optional)
              </label>
              <input
                id="us-calc-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Acme Logistics · Austin, TX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
              />
            </div>
            {error && <p className="text-xs text-[#e01e1e] font-medium">{error}</p>}
            <button type="submit" disabled={submitting} className="sg-pill-btn w-full justify-center text-sm cursor-pointer">
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Calculating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Unlock Instant USD Estimate
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {unlocked && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e01e1e]/30 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
                Estimated 2026 US Delivery Breakdown
              </span>
              <div className="text-2xl sm:text-4xl font-semibold text-[#111111]">{calc.rangeLabel}</div>
              <p className="text-sm text-[#4a4a4a]">
                Estimated delivery window: <strong>{calc.timelineLabel}</strong> · Includes automated QA, DevOps CI/CD &amp; 100% IP transfer.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" onClick={downloadPdfSummary} className="sg-pill-btn-outline text-xs cursor-pointer">
                <Download className="w-3.5 h-3.5" /> Download Scope Breakdown
              </button>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("book_call", { placement: "us_calculator_result" })}
                className="sg-pill-btn text-xs"
              >
                <Calendar className="w-3.5 h-3.5" /> Book EST/PST Review
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2 border-t border-black/10">
            <div>
              <span className="text-[#4a4a4a] block">Scope</span>
              <strong>{calc.projectLabel}</strong>
            </div>
            <div>
              <span className="text-[#4a4a4a] block">Platforms &amp; Tier</span>
              <strong>{calc.platformLabel} · {calc.complexityLabel}</strong>
            </div>
            <div>
              <span className="text-[#4a4a4a] block">Modules Included</span>
              <strong>{calc.featureLabels.join(", ") || "Standard Core Stack"}</strong>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
