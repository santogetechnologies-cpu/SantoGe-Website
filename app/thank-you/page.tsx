"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle2, Clock, MessageCircle, ShieldCheck } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import { SprintRoadmapSvg } from "@/components/animated-visuals"
import { trackConversionEvent } from "@/lib/analytics"

export default function ThankYouPage() {
  const [leadName, setLeadName] = useState("there")
  const [service, setService] = useState("your project")
  const [nda, setNda] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("name")) setLeadName(params.get("name") || "there")
    if (params.get("service")) setService(params.get("service") || "your project")
    setNda(params.get("nda") !== "0")
  }, [])

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  return (
    <StudioPage watermark="CONFIRMED">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 space-y-12">
        <div className="sg-glass p-8 sm:p-12 space-y-6">
          <div className="w-14 h-14 rounded-full bg-[#e01e1e]/10 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7 text-[#e01e1e]" />
          </div>
          <StudioEyebrow>Enquiry Confirmed</StudioEyebrow>
          <h1 className="text-3xl sm:text-5xl font-semibold leading-tight tracking-tight">
            Thank you, {leadName}. Your {service} brief is with our engineering lead.
          </h1>
          <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
            Our Principal Engineering Lead responds promptly on working days.{" "}
            {nda && "A mutual NDA will be prepared alongside your architecture response."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
              <Clock className="w-4 h-4 text-[#e01e1e]" />
              <strong className="block text-sm">Priority Discovery SLA</strong>
              <span className="text-xs text-[#4a4a4a]">Prompt engineering follow-up</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
              <ShieldCheck className="w-4 h-4 text-[#e01e1e]" />
              <strong className="block text-sm">Mutual NDA &amp; IP</strong>
              <span className="text-xs text-[#4a4a4a]">100% code ownership</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
              <Calendar className="w-4 h-4 text-[#e01e1e]" />
              <strong className="block text-sm">Timezone Overlap</strong>
              <span className="text-xs text-[#4a4a4a]">UK / US / AU / CA / UAE / EU</span>
            </div>
          </div>
        </div>

        {/* Immediate Call Booking + Auto-Reply Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 sg-glass p-7 sm:p-9 space-y-5">
            <StudioEyebrow>Fast-Track Option</StudioEyebrow>
            <h2 className="text-2xl font-semibold">Book a 30-minute Technical Discovery Call now</h2>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">
              Pick a time overlapping your business hours with our UK-registered management and senior solution
              architect.
            </p>

            <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
              <iframe
                title="Schedule Discovery Call with SantoGe Technologies"
                src={`${calendlyUrl}?hide_landing_page_details=1&hide_gdpr_banner=1`}
                className="w-full h-[520px] border-0"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("book_call", { placement: "thank_you_page" })}
                className="sg-pill-btn text-sm"
              >
                Open Scheduler in New Tab
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/917708807942?text=${encodeURIComponent(`Hi SantoGe team, I just submitted an enquiry for ${service} (${leadName}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("click_whatsapp", { placement: "thank_you_page" })}
                className="sg-pill-btn-outline text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 sg-glass p-7 sm:p-9 space-y-5">
            <StudioEyebrow>Prep Checklist</StudioEyebrow>
            <h3 className="text-xl font-semibold">3 questions for a sharper estimate</h3>
            <p className="text-xs text-[#4a4a4a] leading-relaxed">
              Having brief answers ready lets us share a reliable budget range and sprint plan on the first call:
            </p>
            <ol className="space-y-4 text-sm text-[#3a3a3a]">
              <li className="p-3.5 rounded-xl bg-black/[0.03] border border-black/5">
                <strong className="block text-[#111111] mb-1">01. Core 90-day outcome</strong>
                What manual bottleneck, revenue metric, or product launch defines success?
              </li>
              <li className="p-3.5 rounded-xl bg-black/[0.03] border border-black/5">
                <strong className="block text-[#111111] mb-1">02. Existing stack &amp; integrations</strong>
                Which ERPs, CRMs, payment gateways, or legacy databases must connect?
              </li>
              <li className="p-3.5 rounded-xl bg-black/[0.03] border border-black/5">
                <strong className="block text-[#111111] mb-1">03. Engagement preference</strong>
                Fixed-scope delivery vs dedicated engineers scaling alongside your team.
              </li>
            </ol>

            <div className="pt-2 space-y-2">
              <Link href="/how-we-work" className="sg-mono text-[#e01e1e] hover:underline block">
                See How Our 80-Person Team Delivers →
              </Link>
              <Link href="/case-studies" className="sg-mono text-[#111111] hover:text-[#e01e1e] block">
                Review Project Architecture Examples →
              </Link>
            </div>
          </div>
        </div>

        <SprintRoadmapSvg timeline="24h NDA Response -> Sprint 1" />
      </div>
    </StudioPage>
  )
}
