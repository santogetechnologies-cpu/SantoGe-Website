import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanIndex, CleanLinks, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { serviceDetails } from "@/lib/services-data"
import { hireRoles } from "@/lib/hire-data"
import { servicesFaqs } from "@/lib/faq-data"

export default function ServicesIndustriesPage() {
  return (
    <StudioPage watermark="CAPABILITIES" clean>
      <CleanHero scene="matrix"
        label="Capabilities"
        title="Custom software, AI and ERP."
        soft="Engineered for your sector."
        lead="With 80+ engineers in India, SantoGe builds digital products, custom ERPs, AI integrations and dedicated teams for healthcare, finance, retail, manufacturing and SaaS."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/industries", label: "All industries" }}
      />

      <CleanSvgShowcase label="One team" title="Every service under one roof" page="/services-industries" alt="Illustration: every service under one roof" />

      <CleanSection label="Services" title="Engineering practices" wide>
        <CleanIndex
          cols={3}
          items={serviceDetails.map((s) => ({
            href: `/services/${s.slug}`,
            title: s.eyebrow.split("— ")[1] || s.h1,
            text: s.answerFirst,
            meta: s.startingTeam.split(",")[0],
          }))}
        />
      </CleanSection>

      <CleanSection label="Hire developers" title="Engineers on your team" tone="white">
        <CleanLinks items={hireRoles.map((r) => ({ href: `/hire-developers/${r.slug}`, label: `Hire ${r.roleName}`, meta: "Hire" }))} />
      </CleanSection>

      <CleanSection label="FAQ" title="Engagement and delivery questions">
        <CleanFaq items={servicesFaqs} />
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
            <MultiStepEnquiryForm sourceLabel="services_industries_page" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
