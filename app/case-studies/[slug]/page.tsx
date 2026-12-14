import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanChips, CleanCta, CleanHero, CleanLinks, CleanList, CleanSection } from "@/components/clean"
import { caseStudiesBySlug } from "@/lib/case-studies-data"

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

      <section className="cl-show">
        <div className="cl-wrap">
          <div className="relative mx-auto max-w-[980px] aspect-[16/9] rounded-2xl bg-[#FAFAF7] flex items-center justify-center p-6" style={{ boxShadow: "inset 0 0 0 1px #e9e8e2" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={study.image} alt={study.title} className="w-full h-full object-contain" />
          </div>
        </div>
      </section>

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
