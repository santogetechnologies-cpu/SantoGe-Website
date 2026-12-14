import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanIndex, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { techPractices } from "@/lib/tech-data"

export default function HubPage() {
  return (
    <StudioPage watermark="Tech stacks" clean>
      <CleanHero scene="layers"
        label="Tech stacks"
        title="Proven stacks, built for clean handover."
        soft="Strongly typed, easy to maintain."
        lead="Every system our 80-person team builds uses battle-tested, typed technology that any senior team can maintain after handover."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/rfp-scope-generator", label: "Generate an RFP scope" }}
      />

      <CleanSvgShowcase
        label="Production Stack"
        title="Strongly typed web, API, data and cloud layers"
        src="/images/svg-architecture-mesh.svg"
        alt="Animated cloud and microservices architecture mesh"
      />

      <CleanSection label="All Tech stacks" title="Browse the full list" wide>
        <CleanIndex cols={3} items={techPractices.map((t) => ({ href: `/tech/${t.slug}`, title: t.name, text: t.answerFirst, meta: "Stack" }))} />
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
            <MultiStepEnquiryForm sourceLabel="tech_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
