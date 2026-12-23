"use client"

import { CALENDAR_URL, BOOKING_URL } from "@/lib/booking"
import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StudioPage } from "@/components/studio-shell"
import { CleanList, CleanSection, PageArt } from "@/components/clean"
import { trackConversionEvent } from "@/lib/analytics"

export default function ThankYouPage() {
  const [leadName, setLeadName] = useState("there")
  const [service, setService] = useState("your project")
  const [nda, setNda] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    try {
      setLeadName(sessionStorage.getItem("sg_lead_name") || "there")
    } catch {
      // storage unavailable: keep the general greeting
    }
    if (params.get("service")) setService(params.get("service") || "your project")
    setNda(params.get("nda") !== "0")
  }, [])

  const calendlyUrl = BOOKING_URL

  return (
    <StudioPage watermark="CONFIRMED" clean>
      <section className="cl-hero cl-hero--stage">
        <div className="cl-wrap">
          <div className="cl-hero-grid">
          <div className="cl-hero-copy">
          <span className="cl-label">Enquiry received</span>
          <h1 className="cl-h1">
            Thank you, {leadName}.<span className="cl-soft"> Your {service} brief is with our engineering lead.</span>
          </h1>
          <p className="cl-lead">
            We reply on the next working day. {nda && "A mutual NDA will be prepared alongside our response."}
          </p>
          <div className="cl-actions">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("book_call", { placement: "thank_you_page" })}
              className="cl-btn"
            >
              Book a call now <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`https://wa.me/917708807942?text=${encodeURIComponent(`Hi SantoGe team, I just submitted an enquiry for ${service} (${leadName}).`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("click_whatsapp", { placement: "thank_you_page" })}
              className="cl-btn cl-btn--ghost"
            >
              Chat on WhatsApp
            </a>
          </div>
          </div>
          <div className="cl-hero-visual cl-hero-visual--art">
            <PageArt page="/thank-you" eager />
          </div>
          </div>
          </div>
      </section>

      {CALENDAR_URL ? (
      <section className="cl-sec" style={{ marginTop: 96 }}>
        <div className="cl-wrap">
          <div className="cl-head max-w-3xl mb-10">
            <span className="cl-label">Fast track</span>
            <h2 className="cl-title">Pick a time for a 30-minute call</h2>
          </div>
          <div className="bg-white" style={{ boxShadow: "inset 0 0 0 1px #e9e8e2", borderRadius: 16, overflow: "hidden" }}>
            <iframe
              title="Schedule a discovery call with SantoGe Technologies"
              src={`${CALENDAR_URL}?hide_landing_page_details=1&hide_gdpr_banner=1`}
              className="w-full h-[620px] border-0"
            />
          </div>
        </div>
      </section>
      ) : (
        <div style={{ height: 96 }} />
      )}

      <CleanSection label="Before the call" title="Three questions for a sharper estimate" tone="white">
        <CleanList
          items={[
            { title: "Your 90-day outcome", text: "Which bottleneck, revenue metric or launch defines success?" },
            { title: "Existing stack and integrations", text: "Which ERPs, CRMs, payment gateways or databases must connect?" },
            { title: "How you want to engage", text: "A fixed-scope project, or dedicated engineers working alongside your team." },
          ]}
        />
        <p className="cl-note" style={{ fontSize: 15 }}>
          Meanwhile: <Link href="/how-we-work">how we work</Link> · <Link href="/case-studies">case studies</Link>
        </p>
      </CleanSection>
    </StudioPage>
  )
}
