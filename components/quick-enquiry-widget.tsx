"use client"

import type React from "react"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowRight, CheckCircle2, Loader2, MessageCircle, Phone, Sparkles, X } from "lucide-react"

const enquiryTopics = [
  "Custom Web App / SaaS",
  "Custom Software & ERP",
  "AI Agents & Automation",
  "Cloud, APIs & Integrations",
  "Dedicated Engineering Team",
]

export default function QuickEnquiryWidget() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState(enquiryTopics[0])
  const [name, setName] = useState("")
  const [contact, setContact] = useState("")
  const [notes, setNotes] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (pathname === "/") return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !contact.trim() || submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
          subject: `Quick Enquiry (${topic}) from ${name}`,
          name,
          contact,
          topic,
          page: pathname,
          message: notes || "Requested a fast callback / project quote.",
          form_type: "quick_enquiry_widget",
        }),
      })
      const result = await response.json()
      if (!result.success) throw new Error("Failed")
      setSent(true)
      setName("")
      setContact("")
      setNotes("")
    } catch {
      setError("Submission failed. Tap WhatsApp below for an instant reply.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* Floating Conversion Bar */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        <a
          href="https://wa.me/917708807942?text=Hi%20SantoGe%20team%2C%20I%20would%20like%20to%20enquire%20about%20a%20project%20or%20program."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Instant WhatsApp Enquiry"
          className="h-11 w-11 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-5 h-5" />
        </a>

        <button
          type="button"
          onClick={() => {
            setSent(false)
            setError(null)
            setOpen(true)
          }}
          className="h-11 px-4 sm:px-5 rounded-full bg-[#111111] text-[#FAFAF7] shadow-xl border border-white/15 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#e01e1e] transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#e01e1e] animate-pulse" aria-hidden="true" />
          <span>Get Free Quote</span>
        </button>
      </div>

      {/* Fast Enquiry Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-[#FAFAF7] border border-black/15 shadow-2xl p-6 sm:p-8 space-y-5 text-[#111111]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#e01e1e]">
                  <Sparkles className="w-3.5 h-3.5" />
                  15-Second Enquiry · 24h SLA
                </span>
                <h2 id="quick-enquiry-title" className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Start your IT project
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close enquiry dialog"
                className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {sent ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#e01e1e]/10 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <h3 className="text-lg font-semibold">Enquiry received</h3>
                <p className="text-sm text-[#4a4a4a]">
                  Our engineering lead will contact you within 24 hours with scope, timeline, and next steps.
                </p>
                <a
                  href="https://wa.me/917708807942?text=Hi%20SantoGe%2C%20I%20just%20submitted%20a%20quick%20enquiry%20on%20the%20website."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#25D366] text-white text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  Fast-Track on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-[#e01e1e]/10 text-xs text-[#b91c1c]">{error}</div>
                )}

                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b] mb-2">
                    What do you need?
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {enquiryTopics.map((item) => {
                      const active = topic === item
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#e01e1e] text-white border-[#e01e1e]"
                              : "bg-white text-[#3a3a3a] border-black/15 hover:border-[#e01e1e]"
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="qe-name" className="block text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                    Your Name *
                  </label>
                  <input
                    id="qe-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#e01e1e]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="qe-contact" className="block text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                    Phone / WhatsApp or Email *
                  </label>
                  <input
                    id="qe-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 ... or name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#e01e1e]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="qe-notes" className="block text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                    Brief Requirement
                  </label>
                  <textarea
                    id="qe-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="What are you building or looking to learn?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#e01e1e] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-[#111111] hover:bg-[#e01e1e] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Get Callback &amp; Plan
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="pt-2 border-t border-black/10 flex items-center justify-between text-xs text-[#4a4a4a]">
                  <a href="tel:+917708807942" className="inline-flex items-center gap-1.5 hover:text-[#e01e1e]">
                    <Phone className="w-3.5 h-3.5 text-[#e01e1e]" />
                    +91 7708807942
                  </a>
                  <a
                    href="https://wa.me/917708807942"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#111111] font-medium hover:text-[#25D366]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    Direct WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
