"use client"

import type React from "react"
import { useState } from "react"
import { CheckCircle2, Loader2, ShieldAlert, Sparkles } from "lucide-react"
import { getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"

const WEB3FORMS_KEY = "f8a5aa5a-9060-46de-bef6-cea11428b474"

export default function HeroAuditWidget({
  countryName = "International",
  topic = "Technical Architecture",
}: {
  countryName?: string
  topic?: string
}) {
  const [url, setUrl] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const cleanUrl = url.trim()
    const cleanEmail = email.trim()

    if (!cleanUrl || cleanUrl.length < 4) {
      setError("Enter your website or app URL.")
      return
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Enter a valid business email.")
      return
    }
    if (isDisposableEmail(cleanEmail)) {
      setError("Please use a business email address.")
      return
    }

    setLoading(true)
    const utm = getStoredUtmParams()
    const landingPage = typeof window !== "undefined" ? window.location.pathname : "/"
    const msg = `Free 15-Point 48-Hour Code, Speed & Security Audit requested for ${cleanUrl} (${countryName} · ${topic})`

    try {
      await Promise.allSettled([
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[48h Hero Audit · ${countryName}] ${cleanUrl} — ${cleanEmail}`,
            from_name: "SantoGe Hero 48h Technical Audit",
            replyto: cleanEmail,
            email: cleanEmail,
            website_url: cleanUrl,
            country: countryName,
            service: "Free 15-Point 48-Hour Code, Speed & Security Teardown",
            landing_page: landingPage,
            utm_source: utm.utm_source || "direct",
            message: msg,
          }),
        }),
        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: "48-Hour 15-Point Audit",
            budget: "Free Teardown",
            timeline: "48 Hours",
            name: cleanEmail.split("@")[0],
            email: cleanEmail,
            company: cleanUrl,
            country: countryName,
            message: msg,
            ndaRequested: true,
            formType: "hero_48h_technical_audit",
            landingPage,
            utm,
          }),
        }),
      ])
    } catch {
      // show confirmation cleanly
    }

    trackConversionEvent("generate_lead", { placement: "hero_48h_audit", country: countryName })
    setLoading(false)
    setDone(true)
  }

  if (done) {
    return (
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e01e1e]/30 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-[#e01e1e] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm space-y-1">
          <strong className="block text-[#111111]">48-Hour 15-Point Audit Queued for {url}</strong>
          <span className="text-[#4a4a4a]">
            Our senior performance &amp; security engineers will email your teardown to <strong>{email}</strong> within 48 business hours.
          </span>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="sg-glass p-5 sm:p-6 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
          <ShieldAlert className="w-3.5 h-3.5 sg-svg-pulse" /> Free 48-Hour Code, Speed &amp; Security Audit
        </span>
        <span className="text-[10.5px] font-mono text-[#6b6b6b]">15-Point Teardown</span>
      </div>
      <p className="text-xs sm:text-sm text-[#4a4a4a]">
        Enter your live URL and work email for a manual + automated performance &amp; security teardown:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="text"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourapp.com"
          aria-label="Website or App URL for free audit"
          className="sg-input py-2.5 text-sm"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email *"
          aria-label="Work email for free audit"
          className="sg-input py-2.5 text-sm"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="submit" disabled={loading} className="sg-pill-btn text-xs sm:text-sm py-3 px-6 whitespace-nowrap cursor-pointer">
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" /> Get Free 48h Audit
            </>
          )}
        </button>
        <span className="text-[11px] font-mono text-[#6b6b6b]">Delivered in 48 business hours</span>
      </div>
      {error && <p className="text-xs text-[#e01e1e] font-medium">{error}</p>}
    </form>
  )
}
