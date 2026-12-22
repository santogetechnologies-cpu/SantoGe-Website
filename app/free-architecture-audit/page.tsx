import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanHero, CleanList, CleanSection, CleanSvgShowcase } from "@/components/clean"

const auditDeliverables = [
  { title: "Bottleneck and legacy risk diagnosis", text: "Database, APIs, authentication and front-end Core Web Vitals." },
  { title: "Build-vs-buy and AI opportunity matrix", text: "Which workflows justify custom code, and which are better served by SaaS." },
  { title: "Realistic first-phase budget", text: "Budget range, team composition and sprint timeline." },
  { title: "Cloud security and cost checklist", text: "Practical fixes for AWS, Azure or GCP." },
]

export default function FreeArchitectureAuditPage() {
  return (
    <StudioPage watermark="AUDIT" clean>
      <CleanHero scene="scan"
        label="Free architecture audit"
        title="A one-page audit of your software, AI and cloud."
        soft="Free, under NDA."
        lead="Before you commit budget to custom software or AI, a principal architect reviews your requirements and returns a practical one-page roadmap and budget range within 48 hours. No obligation."
        primary={{ href: "#get-quote", label: "Claim my free audit" }}
        secondary={{ href: "/cost-estimator", label: "Run the cost estimator first" }}
      />

      <CleanSvgShowcase label="What we look at" title="Your system, reviewed layer by layer" page="/free-architecture-audit" alt="Illustration: your system, reviewed layer by layer" />

      <CleanSection label="What you receive" title="No sales pitch. Just engineering clarity." intro="Mutual NDA signed upfront on request. No obligation to hire us afterwards.">
        <CleanList items={auditDeliverables} />
      </CleanSection>

      <section id="get-quote" className="cl-sec cl-sec--white scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="free_architecture_audit" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
