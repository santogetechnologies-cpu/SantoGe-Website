import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanIndex, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { nicheDetails } from "@/lib/niches-data"

export default function HubPage() {
  return (
    <StudioPage watermark="Specialist niches" clean>
      <CleanHero scene="constellation"
        label="Specialist niches"
        title="Specialist work generalist agencies avoid."
        soft="Solved properly, under NDA."
        lead="From EU AI Act compliant RAG and MCP agent integrations to Excel-to-cloud ERP migrations and SOC 2 hardening: urgent, specialist problems handled by our 80-person team."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/services", label: "All services" }}
      />

      <CleanSvgShowcase
        label="Specialist Delivery"
        title="Security-hardened, compliant engineering for complex workloads"
        src="/images/svg-security-vault.svg"
        alt="Animated enterprise security and compliance vault"
      />

      <CleanSection label="All Specialist niches" title="Browse the full list" wide>
        <CleanIndex cols={3} items={nicheDetails.map((n) => ({ href: `/niches/${n.slug}`, title: n.h1.split(" — ")[0], text: n.answerFirst, meta: n.timeline }))} />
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
            <MultiStepEnquiryForm sourceLabel="niches_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
