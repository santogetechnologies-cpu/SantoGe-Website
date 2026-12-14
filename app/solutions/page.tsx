import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanIndex, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { solutionsData } from "@/lib/solutions-data"

export default function SolutionsHubPage() {
  return (
    <StudioPage watermark="SOLUTIONS" clean>
      <CleanHero scene="flow"
        label="Solutions"
        title="Industry software that fits how you work."
        soft="Built for measurable results."
        lead="Production architecture patterns from our 80-person engineering studio, across healthcare, fintech, commerce, manufacturing, legacy modernisation and private AI."
        primary={{ href: "#get-quote", label: "Get a solution estimate" }}
        secondary={{ href: "/free-architecture-audit", label: "Free architecture audit" }}
      />

      <CleanSvgShowcase
        label="Industry Architecture"
        title="Compliance, ERP workflows and private AI in one blueprint"
        src="/images/blog-transformation.svg"
        alt="Animated industry software architecture transformation"
      />

      <CleanSection label={`${solutionsData.length} industries`} title="Choose your industry" wide>
        <CleanIndex
          items={solutionsData.map((s) => ({
            href: `/solutions/${s.slug}`,
            title: s.h1.split(" — ")[0],
            text: s.answerFirst,
            meta: s.sector,
          }))}
        />
      </CleanSection>

      <CinematicBand
        kicker="Solutions"
        headline="Compliance, integrations and data, designed in from day one."
        sub="Domain workflows and controls, delivered as products your teams enjoy using."
        backdrop="SOLVE"
        tone="dark"
        stats={[
          { value: String(solutionsData.length), label: "industries" },
          { value: "GDPR", label: "HIPAA · SOC 2" },
          { value: "100%", label: "IP yours" },
        ]}
      />

      <CleanCta
        label="Next step"
        title="Tell us about your operation."
        text="We reply within 48 hours with an architecture outline, timeline and price."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/case-studies", label: "See case studies" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="solutions_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
