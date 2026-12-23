import { StudioPage } from "@/components/studio-shell"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanLinks, CleanList, CleanSection, CleanShowcase, CleanSvgShowcase } from "@/components/clean"
import { techPractices, techPracticesBySlug } from "@/lib/tech-data"
import { nextInRing } from "@/lib/ring"

export default function TechDetailPage({ params }: { params: { stack: string } }) {
  const tech = techPracticesBySlug[params.stack]
  if (!tech) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Technology practice not found" primary={{ href: "/tech", label: "View all tech stacks" }} />
      </StudioPage>
    )
  }
  const short = tech.name.split(",")[0]

  return (
    <StudioPage watermark="STACK" clean>
      <CleanHero scene="layers" seed={params.stack}
        crumbs={[{ href: "/tech", label: "Tech stacks" }, { label: tech.name }]}
        label="Stack practice"
        title={tech.h1}
        lead={tech.answerFirst}
        primary={{ href: "#get-quote", label: "Get an estimate" }}
        secondary={{ href: `/hire-developers/${tech.relatedHireSlug}`, label: `Hire ${short} engineers` }}
      />

      <CleanShowcase label="Every project" title="Production pipelines, not prototypes">
        <LiveInterface kind="devops" />
      </CleanShowcase>

      <CleanSvgShowcase
        label="Stack Architecture"
        title={`How our ${short} engineering pods ship cleanly`}
        page={`/tech/${params.stack}`}
        alt={`${tech.name} animated stack architecture`}
      />

      <CleanSection label="Use cases" title={`Where ${tech.name} fits best`} tone="white">
        <CleanList items={tech.bestUseCases} />
      </CleanSection>

      <CleanSection label="Standards" title="Quality gates on every release">
        <CleanList items={tech.architectureStandards} />
      </CleanSection>

      <CleanSection label="FAQ" title={`${tech.name} questions`} tone="white">
        <CleanFaq items={tech.faqs} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related">
        <CleanLinks
          items={[
            ...nextInRing(techPractices, tech.slug).map((x) => ({ href: `/tech/${x.slug}`, label: x.h1, meta: "Stack" })),
            { href: `/services/${tech.relatedServiceSlug}`, label: "The related engineering service", meta: "Service" },
            { href: `/hire-developers/${tech.relatedHireSlug}`, label: `Dedicated ${short} engineers`, meta: "Hire" },
            { href: "/roi-calculator", label: "ROI calculator", meta: "Tool" },
            { href: "/tech", label: "All tech stacks", meta: "Browse" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text={`Tell us about your ${short} project. We reply with scope, timeline and price, under mutual NDA.`}
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`tech_${tech.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
