import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanLinks, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { pricingFaqs } from "@/lib/faq-data"

const models = [
  {
    name: "Fixed-scope project",
    price: "Fixed milestone proposal",
    bestFor: "Defined web apps, AI agents or a first ERP phase with locked deliverables.",
    bullets: [
      "Specification and wireframes signed off upfront",
      "Milestone-based invoicing on a written contract",
      "QA automation and production rollout included",
      "100% of the source code and IP from day one",
    ],
  },
  {
    name: "Dedicated team",
    price: "Monthly retainer",
    bestFor: "Scale-ups and enterprises that need continuous product delivery.",
    bullets: [
      "Developers, AI/ML, QA and a PM or BA",
      "Daily stand-ups in your working hours",
      "Scale up or down month to month",
      "Works in your Slack, Teams, Jira or Linear",
    ],
  },
  {
    name: "Individual engineers",
    price: "Monthly allocation",
    bestFor: "Adding React, Python, AI/ML, Node.js or Flutter capacity fast.",
    bullets: [
      "Vetted engineers from our 80-person team",
      "Senior architects and code review behind them",
      "No recruitment fees or payroll overhead",
      "Technical interview, then onboarding in days",
    ],
  },
]

export default function PricingPage() {
  return (
    <StudioPage watermark="PRICING" clean>
      <CleanHero scene="stairs"
        label="Pricing"
        title="Predictable pricing."
        soft="In your currency."
        lead="Contract directly with SantoGe and save 40–60% against onshore hiring. Start with a scoped estimate, or try the instant calculator."
        primary={{ href: "#get-quote", label: "Request a quote" }}
        secondary={{ href: "/cost-estimator", label: "Try the cost estimator" }}
        facts={[
          { label: "Saving", value: "40–60% below onshore" },
          { label: "Billing", value: "GBP, USD, EUR, AUD, CAD or AED" },
          { label: "Ownership", value: "100% of code and IP is yours" },
        ]}
      />

      <CleanSvgShowcase
        label="Predictable Economics"
        title="40–60% capital efficiency without sacrificing senior architecture"
        src="/images/industry-finance.svg"
        alt="Animated cost and savings comparison dashboard"
      />

      <section className="cl-sec">
        <div className="cl-wrap">
          <div className="cl-head max-w-3xl mb-14">
            <span className="cl-label">Engagement models</span>
            <h2 className="cl-title">Three ways to work with us</h2>
          </div>
          <div className="cl-tiers">
            {models.map((m, i) => (
              <div key={m.name} className="cl-tier">
                <span className="cl-index-top">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{m.price}</span>
                </span>
                <h3>{m.name}</h3>
                <p>{m.bestFor}</p>
                <ul>
                  {m.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a href="#get-quote" className="cl-btn cl-btn--ghost">
                  Get a quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CinematicBand
        kicker="Pricing"
        headline="Transparent milestones. No surprises."
        sub="Fixed-price phases or a monthly dedicated team, priced openly in your currency."
        backdrop="PRICE"
        tone="dark"
        stats={[
          { value: "40–60%", label: "below onshore" },
          { value: "Fixed", label: "milestones" },
          { value: "Monthly", label: "teams" },
        ]}
      />

      <CleanSection label="Local billing" title="Pricing by region" tone="white">
        <CleanLinks
          items={[
            { href: "/uk", label: "United Kingdom", meta: "GBP" },
            { href: "/us", label: "United States", meta: "USD" },
            { href: "/eu", label: "Europe", meta: "EUR" },
            { href: "/au", label: "Australia", meta: "AUD" },
            { href: "/ca", label: "Canada", meta: "CAD" },
            { href: "/ae", label: "United Arab Emirates", meta: "AED" },
          ]}
        />
      </CleanSection>

      <CleanSection label="FAQ" title="Commercial and billing questions">
        <CleanFaq items={pricingFaqs} />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text="Tell us what you need. We reply with scope, timeline and price, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="pricing_page" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
