"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react"
import { detectCountryFromBrowser, getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"

const WEB3FORMS_KEY = "f8a5aa5a-9060-46de-bef6-cea11428b474"

const serviceOptions = [
  { id: "Custom Software", label: "Custom Software", sub: "SaaS, portals & backend systems", icon: Code2 },
  { id: "AI Solution", label: "AI Solution", sub: "Agents, RAG, ML & automation", icon: Bot },
  { id: "ERP Development", label: "ERP System", sub: "Finance, ops & inventory workflows", icon: Database },
  { id: "Web or Mobile App", label: "Web / Mobile App", sub: "React, Next.js, Flutter, iOS/Android", icon: Smartphone },
  { id: "Hire Developers", label: "Hire Developers", sub: "Dedicated 80+ engineer talent pool", icon: Users },
  { id: "Other", label: "Other IT Service", sub: "Cloud, DevOps, QA, UI/UX or support", icon: Layers },
]

const budgetOptions = ["<$10k", "$10–25k", "$25–75k", "$75k+", "Not sure"]
const timelineOptions = ["ASAP (within 2 weeks)", "1–3 months", "Exploring options"]
const countryOptions = [
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "UAE",
  "Europe",
  "India",
  "Other",
]

async function dispatchEnquiry(payload: {
  service: string
  budget: string
  timeline: string
  name: string
  email: string
  company: string
  country: string
  message: string
  phone: string
  ndaRequested: boolean
  estimateRange: string
  honeypot: string
  formType: string
}) {
  const utm = getStoredUtmParams()
  const landingPage = typeof window !== "undefined" ? window.location.pathname : "/"

  // 1. Direct browser-to-Web3Forms dispatch (avoids Cloudflare server-IP blocking)
  const web3Request = () => fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `[International Lead · ${payload.country}] ${payload.service} (${payload.budget}) — ${payload.name}`,
      from_name: "SantoGe B2B Lead Engine",
      replyto: payload.email,
      name: payload.name,
      email: payload.email,
      company: payload.company || "Not provided",
      country: payload.country,
      service: payload.service,
      budget: payload.budget,
      timeline: payload.timeline,
      nda_requested: payload.ndaRequested ? "Yes" : "No",
      estimate_range: payload.estimateRange || "N/A",
      phone: payload.phone || "Not provided",
      landing_page: landingPage,
      utm_source: utm.utm_source || "direct",
      utm_medium: utm.utm_medium || "",
      utm_campaign: utm.utm_campaign || "",
      message: payload.message || "Requested engineering estimate & proposal.",
    }),
  })
    .then(async (r) => {
      if (!r.ok) return false
      const j = (await r.json()) as { success?: boolean }
      return Boolean(j.success)
    })
    .catch(() => false)

  // one more try after a dropped connection or a busy relay, so a brief network fault does not lose the enquiry
  const web3Promise = web3Request().then(async (ok) => {
    if (ok) return true
    await new Promise((done) => setTimeout(done, 1200))
    return web3Request()
  })

  // 2. Parallel server pipeline (/api/lead for Resend / Supabase / CRM / Slack when configured)
  const apiPromise = fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service: payload.service,
      budget: payload.budget,
      timeline: payload.timeline,
      name: payload.name,
      email: payload.email,
      company: payload.company,
      country: payload.country,
      message: payload.message,
      phone: payload.phone,
      ndaRequested: payload.ndaRequested,
      estimateRange: payload.estimateRange,
      landingPage,
      utmSource: utm.utm_source || "direct",
      utmMedium: utm.utm_medium || "",
      utmCampaign: utm.utm_campaign || "",
      website_hp: payload.honeypot,
      formType: payload.formType,
    }),
  })
    .then(async (r) => {
      if (!r.ok) return { ok: false, serverDelivered: false }
      const j = (await r.json()) as { success?: boolean; deliveredServerSide?: boolean }
      return { ok: Boolean(j.success), serverDelivered: Boolean(j.deliveredServerSide) }
    })
    .catch(() => ({ ok: false, serverDelivered: false }))

  const [web3Ok, apiRes] = await Promise.all([web3Promise, apiPromise])
  return {
    delivered: web3Ok || apiRes.serverDelivered,
    accepted: web3Ok || apiRes.ok,
  }
}

export default function MultiStepEnquiryForm({
  defaultService = "",
  estimateRange = "",
  sourceLabel = "site_form",
  compact = false,
  formId,
}: {
  defaultService?: string
  estimateRange?: string
  sourceLabel?: string
  compact?: boolean
  formId?: string
}) {
  const resolvedId = formId !== undefined ? formId : compact ? undefined : "estimate"
  const router = useRouter()
  const [step, setStep] = useState(defaultService ? 2 : 1)
  const [service, setService] = useState(defaultService || "Custom Software")
  const [budget, setBudget] = useState("$10–25k")
  const [timeline, setTimeline] = useState("1–3 months")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [country, setCountry] = useState("United Kingdom")
  const [message, setMessage] = useState("")
  const [phone, setPhone] = useState("")
  const [ndaRequested, setNdaRequested] = useState(true)
  const [honeypot, setHoneypot] = useState("")
  const [fastEmail, setFastEmail] = useState("")
  const [fastSending, setFastSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setCountry(detectCountryFromBrowser())
    getStoredUtmParams()
  }, [])

  const handleFastCallback = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fastEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fastEmail.trim())) {
      setError("Please enter a valid work email for your rate card & NDA.")
      return
    }
    if (isDisposableEmail(fastEmail)) {
      setError("Disposable email addresses are not accepted.")
      return
    }
    setError(null)
    setFastSending(true)
    try {
      const outcome = await dispatchEnquiry({
        service: defaultService || "Quick Rate Card & NDA Request",
        budget: "To be scoped",
        timeline: "ASAP",
        name: "Quick Callback Lead",
        email: fastEmail.trim(),
        company: "Via Fast Rate Bar",
        country,
        message: "Requested engagement rates and mutual NDA.",
        phone: "",
        ndaRequested: true,
        estimateRange,
        honeypot,
        formType: `${sourceLabel}_fast_email`,
      })

      if (!outcome.delivered) {
        throw new Error("Could not reach mail relay right now.")
      }

      trackConversionEvent("generate_lead", {
        service: defaultService || "fast_email",
        country,
        source_label: sourceLabel,
      })

      router.push(`/thank-you?service=${encodeURIComponent(defaultService || "Quick Estimate")}&nda=1`)
    } catch {
      setError("Instant relay unavailable — tap WhatsApp below or email hello@santoge.com directly.")
    } finally {
      setFastSending(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError("Please enter your full name.")
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.")
      return
    }
    if (isDisposableEmail(email)) {
      setError("Temporary/disposable email domains are not accepted.")
      return
    }

    setError(null)
    setSubmitting(true)

    try {
      const outcome = await dispatchEnquiry({
        service,
        budget,
        timeline,
        name: name.trim(),
        email: email.trim(),
        company: company.trim(),
        country,
        message: message.trim(),
        phone: phone.trim(),
        ndaRequested,
        estimateRange,
        honeypot,
        formType: sourceLabel,
      })

      if (!outcome.delivered) {
        throw new Error("Delivery confirmation failed.")
      }

      trackConversionEvent("generate_lead", {
        service,
        budget,
        country,
        source_label: sourceLabel,
      })

      const q = new URLSearchParams({
        service,
        nda: ndaRequested ? "1" : "0",
        country,
      })
      // the name stays in this tab: in the address it would reach analytics and browser history
      try {
        sessionStorage.setItem("sg_lead_name", name.trim())
      } catch {
        // storage unavailable: the page greets without a name
      }
      router.push(`/thank-you?${q.toString()}`)
    } catch {
      setError("Email delivery was interrupted by a network/blocker rule. Use instant WhatsApp or Mailto below so we get your brief right away.")
    } finally {
      setSubmitting(false)
    }
  }

  const whatsappDirectHref = `https://wa.me/917708807942?text=${encodeURIComponent(
    `Hi SantoGe team (${country}), I'd like an estimate for ${service} (Budget: ${budget}, Timeline: ${timeline}).${name ? ` Name: ${name}` : ""}${email ? ` | Email: ${email}` : ""}`,
  )}`

  // When compact=true in above-the-fold heroes, render a frictionless 1-screen instant brief (zero extra Next clicks)
  const [fullWizardMode, setFullWizardMode] = useState(!compact)

  if (compact && !fullWizardMode) {
    return (
      <div id={resolvedId} className="sg-glass p-5 sm:p-6 space-y-4 border-[#e01e1e]/20">
        <div className="flex items-center justify-between gap-2">
          <span className="sg-mono text-[#e01e1e] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            8-Second Free Quote &amp; NDA
          </span>
          <button
            type="button"
            onClick={() => {
              setStep(1)
              setFullWizardMode(true)
            }}
            className="text-[11px] font-medium text-[#6b6b6b] hover:text-[#e01e1e] underline cursor-pointer"
          >
            Use 3-step brief
          </button>
        </div>

        {error && (
          <div role="alert" className="p-3 rounded-xl bg-[#e01e1e]/10 border border-[#e01e1e]/30 text-xs text-[#991b1b] space-y-2">
            <p>{error}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#25D366] text-white text-xs font-semibold"
              >
                <MessageCircle className="w-3 h-3" /> WhatsApp Now
              </a>
              <a
                href={`mailto:hello@santoge.com?subject=${encodeURIComponent(`Project Estimate: ${service}`)}`}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#111111] text-white text-xs font-semibold"
              >
                Email Directly
              </a>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              autoComplete="name"
              aria-label="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name *"
              className="sg-input py-2.5 text-sm"
            />
            <input
              type="email"
              required
              autoComplete="email"
              aria-label="Work Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work Email *"
              className="sg-input py-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              autoComplete="organization"
              aria-label="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company (optional)"
              className="sg-input py-2.5 text-sm"
            />
            <select
              aria-label="Estimated Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="sg-input py-2.5 text-sm"
            >
              {budgetOptions.map((b) => (
                <option key={b} value={b}>
                  Budget: {b}
                </option>
              ))}
            </select>
          </div>

          <input
            type="tel"
            autoComplete="tel"
            aria-label="Phone or WhatsApp number (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone or WhatsApp (optional)"
            className="sg-input py-2.5 text-sm"
          />

          <textarea
            rows={2}
            aria-label="What are you building?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Briefly describe your ${service} goal or timeline...`}
            className="sg-input py-2 text-sm resize-none"
          />

          <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#e01e1e]/[0.04] border border-[#e01e1e]/20 cursor-pointer text-xs font-medium text-[#111111]">
            <input
              type="checkbox"
              checked={ndaRequested}
              onChange={(e) => setNdaRequested(e.target.checked)}
              className="w-4 h-4 accent-[#e01e1e]"
            />
            <ShieldCheck className="w-3.5 h-3.5 text-[#e01e1e] shrink-0" />
            <span>Send mutual NDA first · 100% IP ownership</span>
          </label>

          <button type="submit" disabled={submitting} className="sg-pill-btn w-full py-3 disabled:opacity-60">
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending Estimate Request...
              </>
            ) : (
              <>
                Get Free Estimate &amp; Book Call
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div id={resolvedId} className={`sg-glass ${compact ? "p-5 sm:p-6" : "p-7 sm:p-10"} space-y-5 scroll-mt-28`}>
      {/* Progress Header */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="sg-mono text-[#e01e1e] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Step {step} of 3 · Free NDA Proposal
          </span>
          <span className="sg-mono text-[#6b6b6b]">{Math.round((step / 3) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
          <div className="h-full bg-[#e01e1e] transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3.5 rounded-xl bg-[#e01e1e]/10 border border-[#e01e1e]/30 text-xs sm:text-sm text-[#991b1b] space-y-2">
          <p>{error}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Send via WhatsApp Now
            </a>
            <a
              href={`mailto:hello@santoge.com?subject=${encodeURIComponent(`Project Estimate: ${service}`)}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111111] text-white text-xs font-semibold"
            >
              Email hello@santoge.com
            </a>
          </div>
        </div>
      )}

      {/* Step 1: Service Selection */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#111111]">What do you need built or staffed?</h2>
            <p className="text-xs sm:text-sm text-[#4a4a4a] mt-0.5">
              Written contract · 80+ engineers in India. Pick a track:
            </p>
          </div>

          <div className={`grid gap-2.5 ${compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
            {serviceOptions.map((opt) => {
              const Icon = opt.icon
              const active = service === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setService(opt.id)
                    setError(null)
                    setStep(2)
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                    active ? "bg-[#e01e1e]/10 border-[#e01e1e] shadow-sm" : "bg-white/90 border-black/10 hover:border-[#e01e1e]/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-4 h-4 text-[#e01e1e]" />
                    <ArrowRight className="w-3 h-3 text-[#6b6b6b]" />
                  </div>
                  <strong className="text-xs sm:text-sm font-semibold text-[#111111]">{opt.label}</strong>
                  {!compact && <span className="text-xs text-[#4a4a4a] leading-snug">{opt.sub}</span>}
                </button>
              )
            })}
          </div>

          <div className="pt-2 border-t border-black/10 space-y-2.5">
            <form
              onSubmit={handleFastCallback}
              className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center bg-black/[0.03] p-2.5 rounded-2xl border border-black/10"
            >
              <input
                type="email"
                value={fastEmail}
                onChange={(e) => setFastEmail(e.target.value)}
                autoComplete="email"
                aria-label="Work email for rate card and NDA"
                placeholder="Fast track: enter work email for rate card + NDA"
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-black/15 text-xs focus:outline-none focus:border-[#e01e1e]"
              />
              <button
                type="submit"
                disabled={fastSending}
                className="px-4 py-2 rounded-xl bg-[#111111] hover:bg-[#e01e1e] text-white text-xs font-semibold shrink-0 cursor-pointer transition-colors"
              >
                {fastSending ? "Sending..." : "Send Rates →"}
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href="/careers"
                className="inline-flex items-center gap-1.5 text-[11px] text-[#6b6b6b] hover:text-[#e01e1e] transition-colors"
              >
                <Briefcase className="w-3 h-3" /> Looking for a job? → Careers
              </Link>
              <button type="button" onClick={() => setStep(2)} className="sg-pill-btn text-xs py-2 px-4">
                Next <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Budget & Timeline */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#111111]">Estimated budget &amp; timeline</h2>
            <p className="text-xs text-[#4a4a4a] mt-0.5">
              Track: <strong className="text-[#111111]">{service}</strong>
              {estimateRange ? ` · ${estimateRange}` : ""}
            </p>
          </div>

          <div className="space-y-2">
            <span className="sg-mono block">Budget Tier (USD eq.)</span>
            <div className="flex flex-wrap gap-1.5">
              {budgetOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setBudget(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    budget === item ? "bg-[#e01e1e] text-white border-[#e01e1e]" : "bg-white text-[#222] border-black/15 hover:border-[#e01e1e]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="sg-mono block">Target Timeline</span>
            <div className="flex flex-wrap gap-1.5">
              {timelineOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTimeline(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    timeline === item ? "bg-[#111111] text-white border-[#111111]" : "bg-white text-[#222] border-black/15 hover:border-[#111111]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4a4a4a] hover:text-[#111111] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Change Track
            </button>
            <button type="button" onClick={() => setStep(3)} className="sg-pill-btn text-xs sm:text-sm py-2.5 px-5">
              Next: Send Estimate <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact + NDA + Submit */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#111111]">Where should we send your proposal?</h2>
            <button type="button" onClick={() => setStep(2)} className="text-xs font-medium text-[#4a4a4a] hover:text-[#e01e1e] cursor-pointer">
              Edit scope
            </button>
          </div>

          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              autoComplete="name"
              aria-label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Full Name *"
              className="sg-input py-2.5 text-sm"
            />
            <input
              type="email"
              required
              autoComplete="email"
              aria-label="Work Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work Email (name@company.com) *"
              className="sg-input py-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              autoComplete="organization"
              aria-label="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company (optional)"
              className="sg-input py-2.5 text-sm"
            />
            <select
              aria-label="Country or Region"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="sg-input py-2.5 text-sm"
            >
              {countryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <textarea
            rows={compact ? 2 : 3}
            aria-label="Project Brief"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Optional: describe integrations, users, compliance, or target launch date..."
            className="sg-input py-2.5 text-sm resize-vertical"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
            <input
              type="tel"
              autoComplete="tel"
              aria-label="Phone or WhatsApp number (optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone or WhatsApp (optional)"
              className="sg-input py-2.5 text-sm"
            />

            <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#e01e1e]/[0.04] border border-[#e01e1e]/20 cursor-pointer text-xs font-medium text-[#111111]">
              <input
                type="checkbox"
                checked={ndaRequested}
                onChange={(e) => setNdaRequested(e.target.checked)}
                className="w-4 h-4 accent-[#e01e1e]"
              />
              <ShieldCheck className="w-3.5 h-3.5 text-[#e01e1e] shrink-0" />
              <span>Send mutual NDA first</span>
            </label>
          </div>

          <button type="submit" disabled={submitting} className="sg-pill-btn w-full py-3 disabled:opacity-60">
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending Estimate Request...
              </>
            ) : (
              <>
                Get Free Proposal &amp; Book Call
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#6b6b6b]">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#e01e1e]" /> 100% Code Ownership
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#e01e1e]" /> UK & India · 80+ India Team
            </span>
          </div>
        </form>
      )}
    </div>
  )
}
