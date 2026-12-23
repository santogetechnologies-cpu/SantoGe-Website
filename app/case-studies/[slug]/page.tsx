import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanChips, CleanCta, CleanHero, CleanLinks, CleanList, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { caseStudies, caseStudiesBySlug } from "@/lib/case-studies-data"
import { nextInRing } from "@/lib/ring"

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  const study = caseStudiesBySlug[params.slug]

  if (!study) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Case study not found" primary={{ href: "/case-studies", label: "Back to case studies" }} />
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="DELIVERY" clean>
      <CleanHero scene="rise" seed={params.slug}
        crumbs={[{ href: "/case-studies", label: "Case studies" }, { label: study.industry }]}
        label={study.industry}
        title={study.title}
        lead={study.clientDescriptor}
        facts={[
          { label: "Region", value: study.clientCountry },
          { label: "Timeline", value: study.timeline },
          { label: "Team", value: study.team },
        ]}
      />

      <CleanSvgShowcase label="The system" title="What the build looks like" page={`/case-studies/${params.slug}`} alt={`Illustration: ${study.title}`} />

      <CleanSection label="The challenge" title="What needed to change">
        <p className="cl-statement" style={{ fontSize: "clamp(20px, 2vw, 26px)" }}>
          {study.problem}
        </p>
      </CleanSection>

      <CleanSection label="The solution" title="What we built" tone="white">
        <p className="cl-statement" style={{ fontSize: "clamp(20px, 2vw, 26px)" }}>
          {study.solution}
        </p>
      </CleanSection>

      <CleanSection label="Delivered" title="What went live">
        <CleanList items={study.deliverablesCompleted} />
      </CleanSection>

      <CleanSection label="Technology" title="The stack" tone="white">
        <CleanChips items={study.stack} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related">
        <CleanLinks
          items={[
            ...nextInRing(caseStudies, study.slug).map((x) => ({ href: `/case-studies/${x.slug}`, label: x.title, meta: "Case study" })),
            { href: `/services/${study.relatedServiceSlug}`, label: "The service behind this project", meta: "Service" },
            { href: "/case-studies", label: "All case studies", meta: "Browse" },
            { href: "/pricing", label: "Pricing and engagement models", meta: "Pricing" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Planning something similar?"
        text="Tell us what you need. We reply with scope, timeline and price within 48 hours, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`case_study_${study.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
