import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanIndex, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { caseStudies } from "@/lib/case-studies-data"

export default function HubPage() {
  return (
    <StudioPage watermark="Case studies" clean>
      <CleanHero scene="rise"
        label="Case studies"
        title="How we solve hard operational problems."
        soft="Real builds, under NDA."
        lead="Anonymised reference architectures: the bottleneck, the design choices, the production stack and what went live, for organisations in the US, UK, Europe, the UAE and APAC."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/cost-estimator", label: "Estimate your cost" }}
      />

      <CleanSvgShowcase label="From problem to production" title="How a build takes shape" page="/case-studies" alt="Illustration: how a build takes shape" />

      <CleanSection label="All Case studies" title="Browse the full list" wide>
        <CleanIndex cols={2} items={caseStudies.map((c) => ({ href: `/case-studies/${c.slug}`, title: c.title, text: c.problem, meta: c.industry }))} />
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
            <MultiStepEnquiryForm sourceLabel="case_studies_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
