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
import { codeSuffix, COUNTRY_CONFIGS, type CountryCode } from "@/lib/global-seo-data"
import { getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"

const WEB3FORMS_KEY = "f8a5aa5a-9060-46de-bef6-cea11428b474"

const PLATFORMS = [
  { id: "web", label: "Web App / B2B SaaS", baseMinUsd: 16000, baseMaxUsd: 36000, baseWks: 8 },
  { id: "mobile", label: "iOS & Android Mobile App", baseMinUsd: 18000, baseMaxUsd: 42000, baseWks: 10 },
  { id: "multi", label: "Web + iOS + Android Suite", baseMinUsd: 26000, baseMaxUsd: 58000, baseWks: 12 },
  { id: "ai-erp", label: "AI Agent / Custom ERP System", baseMinUsd: 24000, baseMaxUsd: 64000, baseWks: 12 },
]

const FEATURES = [
  { id: "ai", label: "Private AI / RAG Copilot & MCP", minUsd: 4500, maxUsd: 9500, addWks: 2 },
  { id: "payments", label: "Stripe / Open Banking / Regional Billing", minUsd: 2500, maxUsd: 5200, addWks: 1 },
  { id: "crm", label: "CRM, ERP & Accounting Webhook Sync", minUsd: 3800, maxUsd: 8200, addWks: 2 },
  { id: "sso", label: "SAML SSO, RBAC & Compliance Audit Logs", minUsd: 3500, maxUsd: 7800, addWks: 2 },
  { id: "analytics", label: "Real-Time BI Dashboards & Exports", minUsd: 2800, maxUsd: 6000, addWks: 1 },
  { id: "qa", label: "Full Playwright CI/CD Regression Suite", minUsd: 2000, maxUsd: 4500, addWks: 1 },
]

const TIMELINES = [
  { id: "urgent", label: "Urgent Fast-Track (6–8 weeks)", factor: 1.12, wkOffset: -2 },
  { id: "standard", label: "Balanced Production (10–14 weeks)", factor: 1.0, wkOffset: 0 },
  { id: "phased", label: "Phased Multi-Quarter Rollout", factor: 1.3, wkOffset: 4 },
]

export default function GlobalCostCalculatorWidget({
  defaultCountry = "us",
  contextLabel = "Software & AI Project",
}: {
  defaultCountry?: CountryCode
  contextLabel?: string
}) {
  const [step, setStep] = useState(1)
  const [platform, setPlatform] = useState("web")
  const [features, setFeatures] = useState<string[]>(["ai", "payments"])
  const [timeline, setTimeline] = useState("standard")
  const [country, setCountry] = useState<CountryCode>(defaultCountry)

  const [workEmail, setWorkEmail] = useState("")
  const [phoneOrWa, setPhoneOrWa] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const cfg = COUNTRY_CONFIGS[country]

  const fmt = (usd: number) => {
    const val = Math.round((usd * cfg.rateMultiplier) / 500) * 500
    return `${cfg.currencySymbol}${val.toLocaleString("en-US")}`
  }

  const estimate = useMemo(() => {
    const pl = PLATFORMS.find((p) => p.id === platform) || PLATFORMS[0]
    const tm = TIMELINES.find((t) => t.id === timeline) || TIMELINES[1]
    const pickedFeatures = FEATURES.filter((f) => features.includes(f.id))

    const fMin = pickedFeatures.reduce((s, f) => s + f.minUsd, 0)
    const fMax = pickedFeatures.reduce((s, f) => s + f.maxUsd, 0)
    const fWks = pickedFeatures.reduce((s, f) => s + f.addWks, 0)

    const minUsd = (pl.baseMinUsd + fMin) * tm.factor
    const maxUsd = (pl.baseMaxUsd + fMax) * tm.factor
    const wksMin = Math.max(5, Math.round(pl.baseWks + fWks * 0.6 + tm.wkOffset))
    const wksMax = wksMin + 4

    const lines = [
      { item: `${pl.label} Core Architecture & CI/CD`, cost: `${fmt(pl.baseMinUsd * tm.factor)} – ${fmt(pl.baseMaxUsd * tm.factor)}` },
      ...pickedFeatures.map((f) => ({ item: f.label, cost: `${fmt(f.minUsd * tm.factor)} – ${fmt(f.maxUsd * tm.factor)}` })),
    ]

    return {
      platformLabel: pl.label,
      timelineLabel: `${wksMin}–${wksMax} weeks`,
      rangeLabel: `${fmt(minUsd)} – ${fmt(maxUsd)}${codeSuffix(cfg)}`,
      onshoreComparison: `${fmt(minUsd * 2.4)} – ${fmt(maxUsd * 2.7)}${codeSuffix(cfg)}`,
      lines,
    }
  }, [platform, features, timeline, country, cfg])

  const toggleFeature = (id: string) => {
    setFeatures((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const cleanEmail = workEmail.trim()
    const cleanPhone = phoneOrWa.trim()
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Enter a valid business work email.")
      return
    }
    if (isDisposableEmail(cleanEmail)) {
      setError("Disposable email domains are blocked. Use your company email.")
      return
    }
    if (cleanPhone.length < 6) {
      setError("Enter your Phone or WhatsApp number to unlock the itemized breakdown & PDF scope.")
      return
    }

    setSubmitting(true)
    const utm = getStoredUtmParams()
    const pagePath = typeof window !== "undefined" ? window.location.pathname : `/${country}`
    const breakdownText = `Build & Price Calculator (${contextLabel}) | Country: ${cfg.name} (${cfg.currencyCode}) | Platform: ${estimate.platformLabel} | Features: ${features.join(", ")} | Timeline: ${estimate.timelineLabel} | Total: ${estimate.rangeLabel} | Phone/WA: ${cleanPhone}`

    try {
      await Promise.allSettled([
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[${cfg.shortName} Cost Calculator] ${estimate.rangeLabel} — ${cleanEmail}`,
            from_name: "SantoGe Global Project Calculator",
            replyto: cleanEmail,
            email: cleanEmail,
            phone: cleanPhone,
            country: cfg.name,
            service: estimate.platformLabel,
            budget: estimate.rangeLabel,
            timeline: estimate.timelineLabel,
            landing_page: pagePath,
            utm_source: utm.utm_source || "direct",
            message: breakdownText,
          }),
        }),
        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: estimate.platformLabel,
            budget: estimate.rangeLabel,
            timeline: estimate.timelineLabel,
            name: cleanEmail.split("@")[0],
            email: cleanEmail,
            company: `Phone/WA: ${cleanPhone}`,
            country: cfg.name,
            message: breakdownText,
            ndaRequested: true,
            estimateRange: estimate.rangeLabel,
            formType: "global_build_price_calculator",
            landingPage: pagePath,
            utm,
          }),
        }),
      ])
    } catch {
      // ignore webhook timeout
    }

    trackConversionEvent("cost_estimate", {
      country,
      range: estimate.rangeLabel,
      context: contextLabel,
    })
    setSubmitting(false)
    setUnlocked(true)
  }

  const downloadScopeDoc = () => {
    const doc = [
      `SANTOGE TECHNOLOGIES — 2026 ${cfg.name.toUpperCase()} PROJECT COST BREAKDOWN`,
      "====================================================================",
      `Context: ${contextLabel}`,
      `Client Email: ${workEmail} | Phone/WhatsApp: ${phoneOrWa}`,
      `Target Region & Compliance: ${cfg.name} (${cfg.complianceBodies.join(", ")})`,
      "",
      ...estimate.lines.map((l) => `- ${l.item}: ${l.cost} ${cfg.currencyCode}`),
      "",
      `TOTAL ESTIMATED INVESTMENT: ${estimate.rangeLabel}`,
      `TYPICAL DOMESTIC ONSHORE AGENCY RANGE: ${estimate.onshoreComparison}`,
      `ESTIMATED DELIVERY TIMELINE: ${estimate.timelineLabel}`,
      `OVERLAP WINDOW: ${cfg.overlapWindow}`,
      "",
      "Legal & IP: written contract, mutual NDA, 100% source code ownership from Sprint 1.",
      "Book Architecture Review: https://calendly.com/santoge | WhatsApp: +91 7708807942",
    ].join("\n")

    const blob = new Blob([doc], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `santoge-${cfg.code}-project-scope-2026.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  return (
    <section id="build-price-calculator" className="sg-glass p-6 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
            <Calculator className="w-3.5 h-3.5" /> Interactive Build &amp; Price Calculator ({cfg.currencyCode})
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Price Your {contextLabel} in {cfg.currencyCode}
          </h2>
        </div>
        <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-black/5 border border-black/10">
          Step {unlocked ? 5 : step} of 5
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden shadow-inner">
        <div
          className="h-full bg-[#111111] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${unlocked ? 100 : (step / 5) * 100}%` }}
        />
      </div>

      {!unlocked && step === 1 && (
        <div className="space-y-4">
          <p className="text-sm font-medium">1. Select Platform Scope</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPlatform(p.id)
                  setStep(2)
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  platform === p.id ? "border-[#111111] bg-white shadow-[inset_0_0_0_1px_#111111]" : "border-black/10 bg-white/80 hover:border-black/30"
                }`}
              >
                <strong className="block text-sm">{p.label}</strong>
                <span className="text-xs font-mono text-[#4a4a4a]">From {fmt(p.baseMinUsd)} {cfg.currencyCode}</span>
              </button>
            ))}
          </div>
          <div className="flex justify-end">
            <button type="button" onClick={() => setStep(2)} className="sg-pill-btn text-xs cursor-pointer">
              Next: Select Features <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 2 && (
        <div className="space-y-4">
          <p className="text-sm font-medium">2. Select Required Modules &amp; Integrations</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FEATURES.map((f) => {
              const active = features.includes(f.id)
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleFeature(f.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                    active ? "border-[#111111] bg-white shadow-[inset_0_0_0_1px_#111111]" : "border-black/10 bg-white/80 hover:border-black/30"
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${active ? "text-[#e01e1e]" : "text-black/25"}`} />
                  <div>
                    <strong className="block text-xs sm:text-sm">{f.label}</strong>
                    <span className="text-[11px] font-mono text-[#4a4a4a]">+{fmt(f.minUsd)} est.</span>
                  </div>
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setStep(1)} className="text-xs font-mono text-[#4a4a4a] inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button type="button" onClick={() => setStep(3)} className="sg-pill-btn text-xs cursor-pointer">
              Next: Timeline <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 3 && (
        <div className="space-y-4">
          <p className="text-sm font-medium">3. Choose Target Launch Speed</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TIMELINES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTimeline(t.id)
                  setStep(4)
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  timeline === t.id ? "border-[#111111] bg-white shadow-[inset_0_0_0_1px_#111111]" : "border-black/10 bg-white/80 hover:border-black/30"
                }`}
              >
                <strong className="block text-sm">{t.label}</strong>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setStep(2)} className="text-xs font-mono text-[#4a4a4a] inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button type="button" onClick={() => setStep(4)} className="sg-pill-btn text-xs cursor-pointer">
              Next: Country &amp; Currency <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 4 && (
        <div className="space-y-4">
          <p className="text-sm font-medium">4. Confirm Country &amp; Billing Currency</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {(Object.keys(COUNTRY_CONFIGS) as CountryCode[]).map((code) => {
              const c = COUNTRY_CONFIGS[code]
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setCountry(code)
                    setStep(5)
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    country === code ? "border-[#111111] bg-white shadow-[inset_0_0_0_1px_#111111]" : "border-black/10 bg-white/80 hover:border-black/30"
                  }`}
                >
                  <strong className="block text-sm">{c.name}</strong>
                  <span className="text-xs font-mono text-[#e01e1e]">{c.currencyCode} ({c.currencySymbol})</span>
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setStep(3)} className="text-xs font-mono text-[#4a4a4a] inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button type="button" onClick={() => setStep(5)} className="sg-pill-btn text-xs cursor-pointer">
              Unlock Cost Breakdown <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!unlocked && step === 5 && (
        <form onSubmit={handleUnlock} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white/85 rounded-2xl p-5 sm:p-6 border border-black/10">
          <div className="lg:col-span-6 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
              <Lock className="w-3.5 h-3.5" /> Your {cfg.currencyCode} Scope &amp; Budget Breakdown Is Ready
            </span>
            <h3 className="text-xl font-semibold">
              Enter your Work Email + Phone/WhatsApp to unlock itemized {cfg.currencyCode} pricing &amp; PDF scope
            </h3>
            <p className="text-xs text-[#4a4a4a]">
              Configured for <strong>{cfg.name}</strong>: {estimate.platformLabel} · {features.length} module(s) · {estimate.timelineLabel}.
            </p>
            <button type="button" onClick={() => setStep(4)} className="text-xs font-mono text-[#4a4a4a] inline-flex items-center gap-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Edit Selections
            </button>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div>
              <label htmlFor="gc-email" className="block text-xs font-medium mb-1">Work Email *</label>
              <input
                id="gc-email"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="cto@company.com"
                className="sg-input py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="gc-phone" className="block text-xs font-medium mb-1">Phone or WhatsApp Number *</label>
              <input
                id="gc-phone"
                type="tel"
                required
                value={phoneOrWa}
                onChange={(e) => setPhoneOrWa(e.target.value)}
                placeholder="+1 / +44 / +971 ..."
                className="sg-input py-2.5 text-sm"
              />
            </div>
            {error && <p className="text-xs text-[#e01e1e] font-medium">{error}</p>}
            <button type="submit" disabled={submitting} className="sg-pill-btn w-full justify-center text-sm cursor-pointer">
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating {cfg.currencyCode} Breakdown...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Unlock Itemized {cfg.currencyCode} Breakdown
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {unlocked && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-black/10 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
                Unlocked {cfg.name} Project Estimate ({cfg.currencyCode})
              </span>
              <div className="text-2xl sm:text-4xl font-semibold text-[#111111]">{estimate.rangeLabel}</div>
              <p className="text-xs sm:text-sm text-[#4a4a4a]">
                Estimated launch: <strong>{estimate.timelineLabel}</strong> · Typical local onshore agency cost:{" "}
                <span className="line-through">{estimate.onshoreComparison}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" onClick={downloadScopeDoc} className="sg-pill-btn-outline text-xs cursor-pointer">
                <Download className="w-3.5 h-3.5" /> Download Scope File
              </button>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("book_call", { placement: "global_calculator", country })}
                className="sg-pill-btn text-xs"
              >
                <Calendar className="w-3.5 h-3.5" /> Book {cfg.timezoneLabel} Call
              </a>
            </div>
          </div>

          <div className="border-t border-black/10 pt-4 space-y-2 text-xs sm:text-sm">
            {estimate.lines.map((line) => (
              <div key={line.item} className="flex justify-between py-1 border-b border-black/[0.06]">
                <span className="text-[#4a4a4a]">{line.item}</span>
                <strong className="font-mono text-[#111111]">{line.cost} {cfg.currencyCode}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
