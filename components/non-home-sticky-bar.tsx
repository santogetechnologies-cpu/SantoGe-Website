"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Calculator, FileCheck2, MessageCircle, Phone, Sparkles, X } from "lucide-react"
import { trackConversionEvent } from "@/lib/analytics"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

export default function NonHomeStickyBar() {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [exitModalOpen, setExitModalOpen] = useState(false)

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

  // RULE #1: Never appear on the homepage
  if (pathname === "/") return null

  return (
    <>
      {/* Desktop Subtle Conversion Trigger (Excluded from /) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
        <a
          href="https://wa.me/917708807942?text=Hi%20SantoGe%20engineering%20team%2C%20I%20would%20like%20an%20estimate%20for%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent("click_whatsapp", { placement: "desktop_floating" })}
          aria-label="WhatsApp Engineering Sales"
          className="h-11 px-4 rounded-full bg-[#25D366] text-white shadow-lg flex items-center gap-2 text-xs font-semibold hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="h-11 px-5 rounded-full bg-[#111111] hover:bg-[#e01e1e] text-white shadow-xl border border-white/15 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#e01e1e]" />
          <span>Get a Free Estimate</span>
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
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#111111] text-white text-xs font-semibold"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
        </div>
      </div>

      {/* Exit-Intent Audit Modal (Non-home only) */}
      {exitModalOpen && !drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Free Architecture Audit Offer"
        >
          <div className="w-full max-w-lg rounded-3xl bg-[#FAFAF7] border border-black/15 shadow-2xl p-7 sm:p-9 space-y-5 text-[#111111]">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
                <FileCheck2 className="w-4 h-4" /> Free CTO / Founder Resource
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
    </>
  )
}
