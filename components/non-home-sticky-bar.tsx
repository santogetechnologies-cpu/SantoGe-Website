"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Calculator, CheckCircle2, FileCheck2, Loader2, MessageCircle, Phone, Sparkles, X } from "lucide-react"
import { getStoredUtmParams, isDisposableEmail, trackConversionEvent } from "@/lib/analytics"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const WEB3FORMS_KEY = "f8a5aa5a-9060-46de-bef6-cea11428b474"

export default function NonHomeStickyBar() {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [exitModalOpen, setExitModalOpen] = useState(false)
  const [magnetEmail, setMagnetEmail] = useState("")
  const [magnetError, setMagnetError] = useState("")
  const [magnetSending, setMagnetSending] = useState(false)
  const [magnetUnlocked, setMagnetUnlocked] = useState(false)
  const [scrollBarOpen, setScrollBarOpen] = useState(false)
  const [scrollEmail, setScrollEmail] = useState("")
  const [scrollSending, setScrollSending] = useState(false)
  const [scrollUnlocked, setScrollUnlocked] = useState(false)

  const isCountryMoneyRoute =
    pathname === "/us" ||
    pathname.startsWith("/us/") ||
    pathname === "/uk" ||
    pathname.startsWith("/uk/") ||
    pathname === "/ae" ||
    pathname.startsWith("/ae/") ||
    pathname === "/ca" ||
    pathname.startsWith("/ca/") ||
    pathname === "/au" ||
    pathname.startsWith("/au/")

  const isUsRoute = isCountryMoneyRoute

  // Exit-intent non-intrusive lead magnet (strictly excluded on / and /thank-you)
  useEffect(() => {
    if (pathname === "/" || pathname === "/thank-you" || pathname === "/free-architecture-audit") return
    let armed = false
    const timer = window.setTimeout(() => {
      armed = true
    }, 12000)

    const onMouseLeave = (e: MouseEvent) => {
      if (!armed || e.clientY > 10 || drawerOpen) return
      try {
        if (sessionStorage.getItem("sg_exit_shown") === "1") return
        sessionStorage.setItem("sg_exit_shown", "1")
      } catch {
        // ignore storage limits
      }
      setExitModalOpen(true)
    }

    document.addEventListener("mouseleave", onMouseLeave)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [pathname, drawerOpen])

  // 60% Scroll-Depth Slide-In Micro-Offer (strictly excluded on / and /thank-you)
  useEffect(() => {
    if (pathname === "/" || pathname === "/thank-you") return
    const onScroll = () => {
      try {
        if (sessionStorage.getItem("sg_scroll_dismissed") === "1") return
      } catch {
        // ignore
      }
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 300) return
      const ratio = window.scrollY / docHeight
      if (ratio >= 0.6) {
        setScrollBarOpen(true)
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname])

  // RULE #1: Never appear on the homepage
  if (pathname === "/") return null

  const handleUsMagnetSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMagnetError("")
    const clean = magnetEmail.trim()
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setMagnetError("Enter your work email to unlock the 2026 Rate Card.")
      return
    }
    if (isDisposableEmail(clean)) {
      setMagnetError("Please use a company email address.")
      return
    }
    setMagnetSending(true)
    const utm = getStoredUtmParams()
    try {
      await Promise.allSettled([
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[US Exit Magnet Lead] 2026 Rate Card Request — ${clean}`,
            from_name: "SantoGe US Rate Card Exit Magnet",
            replyto: clean,
            email: clean,
            country: "United States",
            service: "2026 US Software Outsourcing Rate Card & Checklist",
            landing_page: pathname,
            utm_source: utm.utm_source || "direct",
            message: `Unlocked 2026 US Software Outsourcing Rate Card & Checklist from ${pathname}`,
          }),
        }),
        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service: "2026 US Rate Card Magnet",
            budget: "Exploring",
            timeline: "Exploring",
            name: clean.split("@")[0],
            email: clean,
            company: "US Exit Magnet",
            country: "United States",
            message: `Requested 2026 US Software Outsourcing Rate Card from ${pathname}`,
            ndaRequested: false,
            formType: "us_exit_rate_card_magnet",
            landingPage: pathname,
            utm,
          }),
        }),
      ])
    } catch {
      // ignore network jitter and reveal magnet
    }
    trackConversionEvent("generate_lead", { placement: "us_exit_rate_card", path: pathname })
    setMagnetSending(false)
    setMagnetUnlocked(true)
  }

  return (
    <>
      {/* Desktop Subtle Conversion Trigger (Excluded from /) */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-2">
        <a
          href="https://wa.me/917708807942?text=Hi%20SantoGe%20engineering%20team%2C%20I%20would%20like%20an%20estimate%20for%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent("click_whatsapp", { placement: "desktop_floating" })}
          aria-label="WhatsApp Engineering Sales"
          className="h-9 px-3.5 rounded-full bg-white/95 backdrop-blur-md text-[#111111] border border-black/10 hover:border-[#25D366] shadow-md flex items-center gap-1.5 text-[11px] font-semibold hover:-translate-y-0.5 transition-all"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#16a34a]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="h-9 px-4 rounded-full bg-gradient-to-r from-[#e01e1e] to-[#ff4b66] hover:shadow-xl text-white shadow-lg shadow-[#e01e1e]/25 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-white" />
          <span>Free Estimate</span>
        </button>
      </div>

      {/* Mobile Sticky Action Bar: Estimate | WhatsApp | Call (Excluded from /) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-black/15 px-3 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#e01e1e] text-white text-xs font-semibold cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Estimate</span>
          </button>

          <a
            href="https://wa.me/917708807942?text=Hi%20SantoGe%20team%2C%20I%20would%20like%20a%20free%20project%20estimate."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent("click_whatsapp", { placement: "mobile_sticky_bar" })}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#25D366] text-white text-xs font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href="tel:+917708807942"
            onClick={() => trackConversionEvent("click_phone", { placement: "mobile_sticky_bar" })}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#FAFAF7] border border-black/15 text-[#111111] text-xs font-semibold"
          >
            <Phone className="w-3.5 h-3.5 text-[#e01e1e]" />
            <span>Call</span>
          </a>
        </div>
      </div>

      {/* Exit-Intent Audit / US Rate Card Modal (Non-home only) */}
      {exitModalOpen && !drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isUsRoute ? "2026 US Software Outsourcing Rate Card" : "Free Architecture Audit Offer"}
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#FAFAF7] border border-black/15 shadow-2xl p-7 sm:p-9 space-y-5 text-[#111111]">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
                <FileCheck2 className="w-4 h-4" />{" "}
                {isUsRoute ? "Free 2026 US Rate Card & Checklist" : "Free CTO / Founder Resource"}
              </span>
              <button
                type="button"
                onClick={() => setExitModalOpen(false)}
                aria-label="Close offer"
                className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isUsRoute ? (
              magnetUnlocked ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111111]">
                    <CheckCircle2 className="w-5 h-5 text-[#e01e1e]" /> Unlocked: 2026 US Software Outsourcing Rate Card
                  </div>
                  <div className="rounded-2xl bg-white border border-black/10 p-4 space-y-2 text-xs">
                    <div className="flex justify-between border-b border-black/10 pb-1.5">
                      <span>Senior Next.js / React / Node Engineer</span>
                      <strong className="font-mono">$3,200 – $3,900/mo</strong>
                    </div>
                    <div className="flex justify-between border-b border-black/10 pb-1.5">
                      <span>Senior Python / AI &amp; RAG Engineer</span>
                      <strong className="font-mono">$3,600 – $4,400/mo</strong>
                    </div>
                    <div className="flex justify-between border-b border-black/10 pb-1.5">
                      <span>Full-Stack MVP Sprint (6–10 wks)</span>
                      <strong className="font-mono">$14,000 – $28,000</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Custom ERP / Legacy Migration</span>
                      <strong className="font-mono">$28,000 – $72,000</strong>
                    </div>
                  </div>
                  <ul className="text-xs text-[#4a4a4a] space-y-1">
                    <li>• Verify permanent payroll engineers vs agency freelancers</li>
                    <li>• Require UK/US IP assignment clause &amp; daily repo access from Day 1</li>
                    <li>• Confirm 4+ hours live EST/PST morning standup overlap</li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setExitModalOpen(false)
                      setDrawerOpen(true)
                    }}
                    className="sg-pill-btn text-xs w-full justify-center cursor-pointer"
                  >
                    Request Custom US Scope <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold leading-tight">
                    Download the 2026 US Software Outsourcing Rate Card &amp; Checklist
                  </h2>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed">
                    Compare vetted monthly USD rates for React, AI/ML, .NET &amp; ERP squads—plus our 9-point due
                    diligence checklist US CTOs use before signing an offshore engineering partner.
                  </p>
                  <form onSubmit={handleUsMagnetSubmit} className="space-y-3">
                    <input
                      type="email"
                      required
                      value={magnetEmail}
                      onChange={(e) => setMagnetEmail(e.target.value)}
                      placeholder="Enter work email to unlock rate card..."
                      className="w-full px-4 py-3 rounded-xl border border-black/15 bg-white text-sm"
                    />
                    {magnetError && <p className="text-xs text-[#e01e1e] font-medium">{magnetError}</p>}
                    <button type="submit" disabled={magnetSending} className="sg-pill-btn w-full justify-center text-sm cursor-pointer">
                      {magnetSending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Unlocking...
                        </>
                      ) : (
                        <>
                          Unlock 2026 US Rate Card <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )
            ) : (
              <>
                <h2 className="text-2xl font-semibold leading-tight">
                  Before you go — want a free 1-page cost &amp; architecture roadmap?
                </h2>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  Under mutual NDA, our Principal Architect will review your project idea or existing stack and send a
                  realistic budget range, build-vs-buy option, and sprint timeline.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setExitModalOpen(false)
                      setDrawerOpen(true)
                    }}
                    className="sg-pill-btn text-sm"
                  >
                    Request Free Audit <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/cost-estimator"
                    onClick={() => setExitModalOpen(false)}
                    className="sg-pill-btn-outline text-sm"
                  >
                    Try 60s Cost Estimator
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Quick Estimate Modal Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Free Project Estimate"
        >
          <div className="w-full max-w-2xl bg-[#FAFAF7] rounded-3xl border border-black/15 shadow-2xl p-4 sm:p-6 relative my-auto">
            <div className="flex items-center justify-between mb-3 px-2">
              <Link
                href="/cost-estimator"
                onClick={() => setDrawerOpen(false)}
                className="text-xs font-mono uppercase tracking-wider text-[#e01e1e] hover:underline"
              >
                Or try our Interactive Cost Estimator →
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close estimate modal"
                className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <MultiStepEnquiryForm compact sourceLabel="sticky_estimate_drawer" />
          </div>
        </div>
      )}

      {/* 60% Scroll-Depth Non-Intrusive Rate Card Micro-Offer (Wide Desktop, Non-home only) */}
      {scrollBarOpen && !exitModalOpen && !drawerOpen && (
        <div className="hidden xl:block fixed bottom-5 left-5 z-40 w-full max-w-sm rounded-2xl bg-white/95 backdrop-blur-md text-[#111111] border border-black/10 shadow-2xl p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#e01e1e]">
              2026 Tech Stack &amp; Rate Card PDF
            </span>
            <button
              type="button"
              onClick={() => {
                setScrollBarOpen(false)
                try {
                  sessionStorage.setItem("sg_scroll_dismissed", "1")
                } catch {
                  // ignore
                }
              }}
              aria-label="Dismiss rate card bar"
              className="text-[#6b6b6b] hover:text-[#111111] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {scrollUnlocked ? (
            <div className="text-xs space-y-2">
              <p className="text-[#3a3a3a] font-medium">Rate card unlocked! View full USD / GBP / AED / CAD / AUD index:</p>
              <Link
                href="/reports/global-it-outsourcing-cost-index-2026"
                onClick={() => setScrollBarOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#e01e1e] text-white text-xs font-semibold"
              >
                Open 2026 Global Cost Report <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                const clean = scrollEmail.trim()
                if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean) || isDisposableEmail(clean)) return
                setScrollSending(true)
                const utm = getStoredUtmParams()
                try {
                  await Promise.allSettled([
                    fetch("https://api.web3forms.com/submit", {
                      method: "POST",
                      headers: { "Content-Type": "application/json", Accept: "application/json" },
                      body: JSON.stringify({
                        access_key: WEB3FORMS_KEY,
                        subject: `[60% Scroll Rate Card Lead] ${clean}`,
                        from_name: "SantoGe Scroll Micro-Offer",
                        replyto: clean,
                        email: clean,
                        service: "2026 Tech Stack & Rate Card PDF",
                        landing_page: pathname,
                        utm_source: utm.utm_source || "direct",
                        message: `Requested 2026 Tech Stack & Rate Card PDF from 60% scroll offer on ${pathname}`,
                      }),
                    }),
                    fetch("/api/lead", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        service: "2026 Rate Card Scroll Magnet",
                        email: clean,
                        name: clean.split("@")[0],
                        formType: "scroll_60_rate_card",
                        landingPage: pathname,
                        utm,
                      }),
                    }),
                  ])
                } catch {
                  // show unlocked state gracefully
                }
                trackConversionEvent("generate_lead", { placement: "scroll_60_rate_card", path: pathname })
                setScrollSending(false)
                setScrollUnlocked(true)
              }}
              className="space-y-2"
            >
              <p className="text-xs font-medium leading-snug">
                Want our 2026 Tech Stack &amp; Rate Card PDF? Enter your email:
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={scrollEmail}
                  onChange={(e) => setScrollEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 px-3 py-2 rounded-xl bg-white text-[#111111] text-xs"
                />
                <button
                  type="submit"
                  disabled={scrollSending}
                  className="px-4 py-2 rounded-xl bg-[#e01e1e] hover:bg-[#c81818] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  {scrollSending ? "..." : "Send PDF"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  )
}
