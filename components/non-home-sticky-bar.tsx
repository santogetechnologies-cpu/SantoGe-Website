"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calculator, MessageCircle, Phone, Sparkles, X } from "lucide-react"
import { trackConversionEvent } from "@/lib/analytics"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

export default function NonHomeStickyBar() {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)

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
