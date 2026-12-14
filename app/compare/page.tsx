import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanIndex, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { compareData } from "@/lib/compare-data"

export default function HubPage() {
  return (
    <StudioPage watermark="Comparisons" clean>
      <CleanHero scene="versus"
        label="Comparisons"
        title="Honest comparisons for buying decisions."
        soft="Build, buy or outsource."
        lead="Plain trade-off guides for founders, CTOs and finance leads, with costs, risks and when each option makes sense."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/reports/global-it-outsourcing-cost-index-2026", label: "2026 cost index report" }}
      />

      <CleanSvgShowcase
        label="Cost & ROI Index"
        title="Compare 3-year total cost across delivery models"
        src="/images/industry-finance.svg"
        alt="Animated cost and savings comparison dashboard"
      />

      <CleanSection label="All Comparisons" title="Browse the full list" wide>
        <CleanIndex cols={2} items={compareData.map((c) => ({ href: `/compare/${c.slug}`, title: `${c.optionA} vs ${c.optionB}`, text: c.answerFirst, meta: "Compare" }))} />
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
            <MultiStepEnquiryForm sourceLabel="compare_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
