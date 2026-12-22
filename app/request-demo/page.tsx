import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanHero, CleanList, CleanSection, CleanSvgShowcase } from "@/components/clean"

const demoTopics = [
  "Custom software and SaaS architecture walkthrough",
  "AI agents, RAG assistants and automation",
  "Custom ERP development and legacy migration",
  "Web, mobile and multi-platform engineering",
  "Cloud infrastructure, DevOps and automated QA",
  "Dedicated team resourcing",
]

export default function RequestDemoPage() {
  return (
    <StudioPage watermark="DEMO" clean>
      <CleanHero scene="cursor"
        label="Request a walkthrough"
        title="A live architecture walkthrough."
        soft="30 minutes, with an engineer."
        lead="Meet a principal architect under mutual NDA. Walk through technical options, build-vs-buy costs and timelines before you commit budget."
        primary={{ href: "#get-quote", label: "Schedule a walkthrough" }}
        secondary={{ href: "/how-we-work", label: "How we work" }}
      />

      <CleanSvgShowcase label="In the demo" title="See a working system, not slides" page="/request-demo" alt="Illustration: see a working system, not slides" />

      <CleanSection label="Agenda" title="What we can cover" intro="You speak directly with technical leadership, not a sales team.">
        <CleanList items={demoTopics} />
      </CleanSection>

      <section id="get-quote" className="cl-sec cl-sec--white scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="request_demo_page" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
