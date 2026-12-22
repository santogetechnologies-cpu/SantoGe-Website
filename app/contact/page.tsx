"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanSection, CleanTable, PageArt } from "@/components/clean"
import { trackConversionEvent } from "@/lib/analytics"

export default function ContactPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  return (
    <StudioPage watermark="CONTACT" clean>
      <section className="cl-hero cl-hero--stage">
        <div className="cl-wrap">
          <div className="cl-hero-grid">
          <div className="cl-hero-copy">
          <span className="cl-label">Contact</span>
          <h1 className="cl-h1">
            Tell us what you're building.<span className="cl-soft"> We'll reply within a business day.</span>
          </h1>
          <p className="cl-lead">
            Share your goals and budget below. You get a tailored technical estimate, a mutual NDA and a link to book a discovery call.
          </p>
          <div className="cl-actions">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("book_call", { placement: "contact_hero" })}
              className="cl-btn"
            >
              Book a 30-minute call <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://wa.me/917708807942?text=Hi%20SantoGe%20team%2C%20I%20would%20like%20to%20discuss%20an%20IT%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent("click_whatsapp", { placement: "contact_hero" })}
              className="cl-btn cl-btn--ghost"
            >
              Message us on WhatsApp
            </a>
          </div>
          </div>
          <div className="cl-hero-visual cl-hero-visual--art">
            <PageArt page="/contact" eager />
          </div>
          </div>
          <dl className="cl-facts">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:hello@santoge.com">hello@santoge.com</a>
              </dd>
            </div>
            <div>
              <dt>Phone and WhatsApp</dt>
              <dd>
                <a href="tel:+917708807942" onClick={() => trackConversionEvent("click_phone", { placement: "contact_card" })}>
                  +91 7708807942
                </a>
              </dd>
            </div>
            <div>
              <dt>Delivery centre</dt>
              <dd style={{ fontSize: 16 }}>4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001, India</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="get-quote" className="cl-sec scroll-mt-24" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="contact_page" />
          </div>
        </div>
      </section>

      <CleanSection label="Working hours" title="Live overlap with your team" tone="white" wide>
        <CleanTable
          head={["Region", "Daily overlap"]}
          rows={[
            ["UK and Europe (GMT / CET)", "5–6 hours"],
            ["USA and Canada (EST / CST / PST)", "Morning EST"],
            ["Australia (AEST / AEDT)", "6+ hours"],
            ["UAE and Middle East (GST)", "Full working day"],
          ]}
        />
      </CleanSection>

      <section className="cl-cta">
        <div className="cl-wrap">
          <span className="cl-label">Not ready for a brief?</span>
          <h2>Check a ballpark budget first.</h2>
          <p>Pick platforms, features and compliance level, and see an indicative cost in about a minute.</p>
          <div className="cl-actions">
            <Link href="/cost-estimator" className="cl-btn">
              Open the cost estimator <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
