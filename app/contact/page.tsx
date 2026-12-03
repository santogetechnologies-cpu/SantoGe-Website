"use client"

import Link from "next/link"
import { ArrowRight, Calendar, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import { AnnotatedBlueprintSvg, LiveOverlapTimelineSvg } from "@/components/animated-visuals"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { trackConversionEvent } from "@/lib/analytics"

export default function ContactPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  return (
    <StudioPage watermark="CONTACT">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-14">
            <StudioEyebrow>01 — Get a Free Estimate</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Scope your software, AI, or dedicated engineering team.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
              <strong>Answer-first overview:</strong> UK-registered SantoGe delivers from our 80-person engineering
              centre in India. Tell us your budget tier and goals below to receive a tailored technical estimate, mutual
              NDA, and discovery call booking link.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("book_call", { placement: "contact_hero" })}
                className="sg-pill-btn"
              >
                Book 30-Min Discovery Call
                <Calendar className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917708807942?text=Hi%20SantoGe%20team%2C%20I%20would%20like%20to%20discuss%20an%20IT%20project."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("click_whatsapp", { placement: "contact_hero" })}
                className="sg-pill-btn-outline"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Engineering Lead
              </a>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        {/* Verified Direct Channels */}
        <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-14">
          <div className="p-7 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="sg-mono">Direct Sales Email</span>
              <Mail className="w-4 h-4 text-[#e01e1e]" />
            </div>
            <a href="mailto:hello@santoge.com" className="text-lg font-semibold block hover:text-[#e01e1e]">
              hello@santoge.com
            </a>
            <p className="text-xs text-[#4a4a4a]">Prompt business-day response. Mutual NDA included upfront.</p>
          </div>

          <div className="p-7 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="sg-mono">Phone &amp; WhatsApp</span>
              <Phone className="w-4 h-4 text-[#e01e1e]" />
            </div>
            <a
              href="tel:+917708807942"
              onClick={() => trackConversionEvent("click_phone", { placement: "contact_card" })}
              className="text-lg font-semibold block hover:text-[#e01e1e]"
            >
              +91 7708807942
            </a>
            <p className="text-xs text-[#4a4a4a]">Direct line &amp; WhatsApp to engineering consultations.</p>
          </div>

          <div className="p-7 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="sg-mono">Legal &amp; Delivery Centre</span>
              <MapPin className="w-4 h-4 text-[#e01e1e]" />
            </div>
            <p className="text-xs font-semibold text-[#111111] leading-relaxed">
              UK-Registered Company · Delivery Centre: 4th Floor, Capital Towers, Statue, Palayam,
              Thiruvananthapuram, Kerala 695001, India
            </p>
          </div>
        </div>

        {/* Multi-Step Form + Global Timezone Windows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-7">
            <MultiStepEnquiryForm sourceLabel="contact_page" />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="sg-glass p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#e01e1e]" />
                <span className="sg-mono">International Timezone Overlap</span>
              </div>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                Our 80-person engineering centre runs dedicated overlap windows so US, UK, EU, UAE, Canadian, and
                Australian stakeholders join live standups easily:
              </p>
              <div className="divide-y divide-black/10 text-xs">
                <div className="py-2.5 flex justify-between">
                  <span className="font-semibold">UK &amp; Europe (GMT / CET)</span>
                  <span className="text-[#4a4a4a]">5–6 hrs daily overlap</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="font-semibold">USA &amp; Canada (EST / CST / PST)</span>
                  <span className="text-[#4a4a4a]">Morning EST overlap</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="font-semibold">Australia (AEST / AEDT)</span>
                  <span className="text-[#4a4a4a]">6+ hrs working-day overlap</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="font-semibold">UAE &amp; Middle East (GST)</span>
                  <span className="text-[#4a4a4a]">Full day overlap</span>
                </div>
              </div>
            </div>

            <div className="sg-glass p-7 space-y-4">
              <span className="sg-mono text-[#e01e1e] block">Not ready for a full brief?</span>
              <h3 className="text-lg font-semibold">Check ballpark budget first</h3>
              <p className="text-xs text-[#4a4a4a] leading-relaxed">
                Configure platforms, features, and compliance level in our interactive estimator.
              </p>
              <Link href="/cost-estimator" className="sg-pill-btn-outline w-full text-xs">
                Open Cost Estimator <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5">
            <LiveOverlapTimelineSvg />
          </div>
          <div className="lg:col-span-7">
            <AnnotatedBlueprintSvg
              eyebrow="Direct Engineering Onboarding"
              title="From NDA & Architecture Call to Sprint One"
              layers={[
                "24h Response & Mutual NDA",
                "Principal Tech Lead Scoping",
                "Fixed Quote or Dedicated Pod",
                "Weekly Git & Staging Signoff",
              ]}
              imageSrc="/images/blog-software-collaboration.svg"
            />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
