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
  FileUp,
  Layers,
  Loader2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react"
import { detectCountryFromBrowser, getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"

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

export default function MultiStepEnquiryForm({
  defaultService = "",
  estimateRange = "",
  sourceLabel = "site_form",
  compact = false,
}: {
  defaultService?: string
  estimateRange?: string
  sourceLabel?: string
  compact?: boolean
}) {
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
  const [attachmentName, setAttachmentName] = useState("")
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
      setError("Please enter a valid work email for a quick rate card & NDA.")
      return
    }
    if (isDisposableEmail(fastEmail)) {
      setError("Disposable email addresses are not accepted.")
      return
    }
    setError(null)
    setFastSending(true)
    const utm = getStoredUtmParams()
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: defaultService || "Quick Rate Card & NDA Request",
          budget: "To be scoped",
          timeline: "ASAP",
          name: "Quick Callback Lead",
          email: fastEmail.trim(),
          country,
          ndaRequested: true,
          estimateRange,
          landingPage: typeof window !== "undefined" ? window.location.pathname : "/",
          utmSource: utm.utm_source || "direct",
          utmMedium: utm.utm_medium || "",
          utmCampaign: utm.utm_campaign || "",
          website_hp: honeypot,
          formType: `${sourceLabel}_fast_email`,
        }),
      })
      const result = (await response.json()) as { success?: boolean; message?: string }
      if (!response.ok || !result.success) throw new Error(result.message || "Failed")
      trackConversionEvent("generate_lead", { service: defaultService || "fast_email", country, source_label: sourceLabel })
      router.push(`/thank-you?service=${encodeURIComponent(defaultService || "Quick Estimate")}&nda=1`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send request. Please email hello@santoge.com.")
    } finally {
      setFastSending(false)
    }
  }

  const validateStep3 = () => {
    if (!name.trim()) return "Please enter your full name."
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid work email address."
    }
    if (isDisposableEmail(email)) {
      return "Temporary/disposable email domains are not accepted. Please use your business or standard email."
    }
    if (!company.trim()) return "Please enter your company or organization name."
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationError = validateStep3()
    if (validationError) {
      setError(validationError)
      return
    }

    setError(null)
    setSubmitting(true)
    const utm = getStoredUtmParams()

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          budget,
          timeline,
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          country,
          message: message.trim(),
          attachmentName,
          ndaRequested,
          estimateRange,
          landingPage: typeof window !== "undefined" ? window.location.pathname : "/",
          utmSource: utm.utm_source || "direct",
          utmMedium: utm.utm_medium || "",
          utmCampaign: utm.utm_campaign || "",
          website_hp: honeypot,
          formType: sourceLabel,
        }),
      })

      const result = (await response.json()) as { success?: boolean; message?: string; autoReplySummary?: unknown }
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit enquiry right now.")
      }

      trackConversionEvent("generate_lead", {
        service,
        budget,
        country,
        source_label: sourceLabel,
      })

      const q = new URLSearchParams({
        service,
        name: name.trim(),
        nda: ndaRequested ? "1" : "0",
        country,
      })
      router.push(`/thank-you?${q.toString()}`)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Network issue. Please message us on WhatsApp (+91 7708807942) or email hello@santoge.com.",
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div id="estimate" className={`sg-glass ${compact ? "p-6 sm:p-7" : "p-7 sm:p-10"} space-y-6 scroll-mt-28`}>
      {/* Progress Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="sg-mono text-[#e01e1e] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Step {step} of 3 · Free Project Estimate
          </span>
          <span className="sg-mono text-[#6b6b6b]">{Math.round((step / 3) * 100)}% Complete</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
          <div
            className="h-full bg-[#e01e1e] transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3.5 rounded-xl bg-[#e01e1e]/10 border border-[#e01e1e]/30 text-sm text-[#b91c1c]">
          {error}
        </div>
      )}

      {/* Step 1: Service Selection */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#111111]">What do you need built or staffed?</h3>
            <p className="text-sm text-[#4a4a4a] mt-1">
              UK-registered delivery with 80+ in-house engineers. Select one focus area to continue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                    active
                      ? "bg-[#e01e1e]/10 border-[#e01e1e] shadow-sm"
                      : "bg-white/80 border-black/10 hover:border-[#e01e1e]/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-[#e01e1e]" />
                    <ArrowRight className="w-3.5 h-3.5 text-[#6b6b6b]" />
                  </div>
                  <strong className="text-sm font-semibold text-[#111111]">{opt.label}</strong>
                  <span className="text-xs text-[#4a4a4a] leading-snug">{opt.sub}</span>
                </button>
              )
            })}
          </div>

          <div className="pt-3 border-t border-black/10 space-y-3">
            <form onSubmit={handleFastCallback} className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center bg-black/[0.03] p-3 rounded-2xl border border-black/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#111111] shrink-0 px-1">
                In a hurry? Send rate card + NDA:
              </span>
              <input
                type="email"
                value={fastEmail}
                onChange={(e) => setFastEmail(e.target.value)}
                placeholder="you@company.com"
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

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 text-xs text-[#6b6b6b] hover:text-[#e01e1e] transition-colors"
              >
                <Briefcase className="w-3.5 h-3.5" />
                I&apos;m looking for a job / internship → Go to Careers
              </Link>
              <button type="button" onClick={() => setStep(2)} className="sg-pill-btn text-xs py-2.5 px-5">
                Continue 3-Step Brief
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Budget & Timeline */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#111111]">Estimated budget &amp; timeline</h3>
            <p className="text-sm text-[#4a4a4a] mt-1">
              Selected track: <strong className="text-[#111111]">{service}</strong>
              {estimateRange ? ` · Estimator: ${estimateRange}` : ""}
            </p>
          </div>

          <div className="space-y-2.5">
            <span className="sg-mono block">Expected Budget (USD equivalent)</span>
            <div className="flex flex-wrap gap-2">
              {budgetOptions.map((item) => {
                const active = budget === item
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBudget(item)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#e01e1e] text-white border-[#e01e1e]"
                        : "bg-white text-[#222] border-black/15 hover:border-[#e01e1e]"
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="sg-mono block">Target Kickoff Timeline</span>
            <div className="flex flex-wrap gap-2">
              {timelineOptions.map((item) => {
                const active = timeline === item
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTimeline(item)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#111111] text-white border-[#111111]"
                        : "bg-white text-[#222] border-black/15 hover:border-[#111111]"
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4a4a4a] hover:text-[#111111] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button type="button" onClick={() => setStep(3)} className="sg-pill-btn text-sm">
              Next: Contact Details
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact + NDA + Submit */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-[#111111]">Where should we send your estimate?</h3>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-xs font-medium text-[#4a4a4a] hover:text-[#e01e1e] cursor-pointer"
            >
              Edit scope
            </button>
          </div>

          {/* Honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="ms-name" className="sg-mono block">
                Full Name *
              </label>
              <input
                id="ms-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                className="sg-input"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ms-email" className="sg-mono block">
                Work Email *
              </label>
              <input
                id="ms-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="sg-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="ms-company" className="sg-mono block">
                Company Name *
              </label>
              <input
                id="ms-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Ltd"
                className="sg-input"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ms-country" className="sg-mono block">
                Country / Region
              </label>
              <select
                id="ms-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="sg-input"
              >
                {countryOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ms-message" className="sg-mono block">
              Project Goals or Stack Notes (Optional)
            </label>
            <textarea
              id="ms-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about integrations, target users, compliance requirements, or team size..."
              className="sg-input resize-vertical"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-black/[0.03] border border-black/10 cursor-pointer text-xs text-[#3a3a3a]">
              <FileUp className="w-4 h-4 text-[#e01e1e] shrink-0" />
              <span className="truncate">{attachmentName || "Attach brief / RFP (optional)"}</span>
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,.png,.jpg"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) setAttachmentName(`${file.name} (${Math.ceil(file.size / 1024)} KB)`)
                }}
              />
            </label>

            <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#e01e1e]/[0.04] border border-[#e01e1e]/20 cursor-pointer text-xs font-medium text-[#111111]">
              <input
                type="checkbox"
                checked={ndaRequested}
                onChange={(e) => setNdaRequested(e.target.checked)}
                className="w-4 h-4 accent-[#e01e1e]"
              />
              <ShieldCheck className="w-4 h-4 text-[#e01e1e] shrink-0" />
              <span>Send me a mutual NDA first</span>
            </label>
          </div>

          <button type="submit" disabled={submitting} className="sg-pill-btn w-full disabled:opacity-60">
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

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#6b6b6b] pt-1">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" /> 100% Code Ownership
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" /> Reply within [NEED: X] hrs
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" /> UK-Registered · 80+ India Team
            </span>
          </div>
        </form>
      )}
    </div>
  )
}
