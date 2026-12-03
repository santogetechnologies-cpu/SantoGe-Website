"use client"

import type React from "react"
import { useEffect, useState } from "react"
import {
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Loader2,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"

const WEB3FORMS_KEY = "f8a5aa5a-9060-46de-bef6-cea11428b474"

export default function UsTrustSignals({ cityOrTopic = "US Businesses" }: { cityOrTopic?: string }) {
  const [siteUrl, setSiteUrl] = useState("")
  const [auditEmail, setAuditEmail] = useState("")
  const [auditError, setAuditError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [clockText, setClockText] = useState("09:00 AM – 01:30 PM EST / 06:00 AM – 10:30 AM PST daily overlap")

  useEffect(() => {
    try {
      const now = new Date()
      const est = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour: "numeric",
        minute: "2-digit",
      }).format(now)
      const pst = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "numeric",
        minute: "2-digit",
      }).format(now)
      setClockText(`Live right now: ${est} EST · ${pst} PST`)
    } catch {
      // keep default text
    }
  }, [])

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuditError("")
    const cleanUrl = siteUrl.trim()
    const cleanEmail = auditEmail.trim()

    if (!cleanUrl || cleanUrl.length < 4) {
      setAuditError("Enter your current website URL or product domain.")
      return
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setAuditError("Please enter a valid work email address.")
      return
    }
    if (isDisposableEmail(cleanEmail)) {
      setAuditError("Please enter a business email (disposable emails are blocked).")
      return
    }

    setSubmitting(true)
    const utm = getStoredUtmParams()
    const landingPage = typeof window !== "undefined" ? window.location.pathname : "/us"
    const auditNotes = `Requested Free 48-Hour Website Speed, Security & UX Audit for ${cleanUrl} (Context: ${cityOrTopic})`

    try {
      await Promise.allSettled([
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[Free 48h Audit Request · US] ${cleanUrl} — ${cleanEmail}`,
            from_name: "SantoGe 48h US Audit Offer",
            replyto: cleanEmail,
            email: cleanEmail,
            website_url: cleanUrl,
            country: "United States",
            service: "Free 48-Hour Speed, Security & UX Audit",
            landing_page: landingPage,
            utm_source: utm.utm_source || "direct",
            message: auditNotes,
          }),
        }),
        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: "Free 48-Hour Speed, Security & UX Audit",
            budget: "Free Audit -> Scope",
            timeline: "48 Hours",
            name: cleanEmail.split("@")[0],
            email: cleanEmail,
            company: cleanUrl,
            country: "United States",
            message: auditNotes,
            ndaRequested: true,
            estimateRange: "$0 Free Audit",
            formType: "us_free_48h_audit",
            landingPage,
            utm,
          }),
        }),
      ])
    } catch {
      // display confirmation gracefully
    }

    trackConversionEvent("generate_lead", {
      offer: "free_48h_audit",
      topic: cityOrTopic,
    })
    setSubmitting(false)
    setSubmitted(true)
  }

  return (
    <div className="space-y-8">
      {/* Free 48-Hour Speed, Security & UX Audit Offer */}
      <section className="sg-glass p-6 sm:p-10 border-[#e01e1e]/25 bg-gradient-to-br from-white via-[#FAFAF7] to-[#e01e1e]/[0.04]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
              <ShieldAlert className="w-3.5 h-3.5" /> Free 48-Hour Teardown for {cityOrTopic}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-tight">
              Get a Free 48-Hour Website Speed, Security &amp; UX Audit
            </h2>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">
              Before spending a dollar, our senior performance &amp; security engineers run a manual + automated teardown
              of your live site or web app—delivering prioritized Core Web Vitals fixes, auth/API security checks, and
              conversion bottlenecks within 48 business hours.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-[#4a4a4a] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" /> Core Web Vitals (&lt;1.5s target)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" /> OWASP &amp; Header Hardening Check
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" /> CRO Funnel Leak Report
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            {submitted ? (
              <div className="p-6 rounded-2xl bg-white border border-black/10 space-y-3">
                <CheckCircle2 className="w-7 h-7 text-[#e01e1e]" />
                <strong className="block text-base">48-Hour Audit Request Logged</strong>
                <p className="text-xs text-[#4a4a4a] leading-relaxed">
                  We have queued <strong>{siteUrl}</strong> for engineering review. Expect your video + PDF audit at{" "}
                  <strong>{auditEmail}</strong>.
                </p>
                <a
                  href={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent("book_call", { placement: "us_audit_confirmed" })}
                  className="sg-pill-btn text-xs"
                >
                  Book Live EST/PST Walkthrough <Calendar className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleAuditSubmit} className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 space-y-3 shadow-sm">
                <div>
                  <label htmlFor="us-audit-url" className="block text-xs font-medium mb-1">
                    Website or App URL *
                  </label>
                  <input
                    id="us-audit-url"
                    type="text"
                    required
                    value={siteUrl}
                    onChange={(e) => setSiteUrl(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="us-audit-email" className="block text-xs font-medium mb-1">
                    Where should we send your 48h audit? *
                  </label>
                  <input
                    id="us-audit-email"
                    type="email"
                    required
                    value={auditEmail}
                    onChange={(e) => setAuditEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm"
                  />
                </div>
                {auditError && <p className="text-xs text-[#e01e1e] font-medium">{auditError}</p>}
                <button type="submit" disabled={submitting} className="sg-pill-btn w-full justify-center text-sm cursor-pointer">
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Send My Free 48-Hour Audit
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* USD Pricing + Live EST/PST Slots + Honest US Trust Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="sg-glass p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#e01e1e]">
            <DollarSign className="w-4 h-4" /> Transparent USD Pricing Ranges
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-black/10 pb-2">
              <span className="text-[#4a4a4a]">SaaS MVP / Web App Sprint</span>
              <strong className="font-mono">$12k – $28k</strong>
            </div>
            <div className="flex items-center justify-between border-b border-black/10 pb-2">
              <span className="text-[#4a4a4a]">Custom AI / RAG Automation</span>
              <strong className="font-mono">$14k – $36k</strong>
            </div>
            <div className="flex items-center justify-between border-b border-black/10 pb-2">
              <span className="text-[#4a4a4a]">Enterprise ERP / Legacy Rebuild</span>
              <strong className="font-mono">$28k – $75k+</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#4a4a4a]">Dedicated Senior Engineer</span>
              <strong className="font-mono">$3,200 – $4,200/mo</strong>
            </div>
          </div>
        </div>

        <div className="sg-glass p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#e01e1e]">
            <Clock className="w-4 h-4" /> Live EST &amp; PST Consultation Slots
          </div>
          <p className="text-xs font-mono text-[#4a4a4a]">{clockText}</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              "08:30 AM EST · 05:30 AM PST",
              "09:30 AM EST · 06:30 AM PST",
              "11:00 AM EST · 08:00 AM PST",
              "12:30 PM EST · 09:30 AM PST",
            ].map((slot) => (
              <a
                key={slot}
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("book_call", { placement: "us_est_pst_slot", slot })}
                className="px-2.5 py-2 rounded-xl border border-black/15 bg-white/80 hover:border-[#e01e1e] text-[11px] font-mono text-center transition-colors"
              >
                {slot}
              </a>
            ))}
          </div>
        </div>

        <div className="sg-glass p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#e01e1e]">
            <ShieldCheck className="w-4 h-4" /> US Desk, Legal &amp; Direct Line
          </div>
          <p className="text-xs text-[#4a4a4a] leading-relaxed">
            UK-registered legal entity (100% US client IP assignment + mutual NDA) backed by 80+ in-house engineers in
            India. Verified US case quotes &amp; dedicated +1 virtual VoIP routing can be added on owner go-live.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href="tel:+917708807942"
              onClick={() => trackConversionEvent("click_phone", { placement: "us_trust_desk" })}
              className="px-3 py-2 rounded-xl border border-black/15 bg-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#e01e1e]" /> +91 7708807942
            </a>
            <a
              href="https://wa.me/917708807942?text=Hi%20SantoGe%20US%20Desk%2C%20we%20would%20like%20to%20discuss%20a%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("click_whatsapp", { placement: "us_trust_desk" })}
              className="px-3 py-2 rounded-xl bg-[#25D366] text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Direct WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
