import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanIndex, CleanList, CleanSection, CleanSvgShowcase } from "@/components/clean"
import { serviceDetails } from "@/lib/services-data"
import { servicesFaqs } from "@/lib/faq-data"

export default function ServicesPage() {
  return (
    <StudioPage watermark="SERVICES" clean>
      <CleanHero scene="tiles"
        label="Services"
        title="Custom software, AI and dedicated teams."
        soft="Built by 80+ in-house engineers."
        lead="A software engineering studio operating in the UK and India, with an 80-person delivery centre in India. Start with a fixed-price first phase or a dedicated monthly team, under mutual NDA, with 100% of the IP transferred to you."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
        facts={[
          { label: "Disciplines", value: `${serviceDetails.length} engineering services` },
          { label: "Typical launch", value: "8–20 weeks to production" },
          { label: "Ownership", value: "100% of code and IP is yours" },
        ]}
      />

      <CleanSvgShowcase
        label="Engineering Blueprint"
        title="Full-stack systems, private AI and QA pipelines in one architecture"
        src="/images/svg-architecture-mesh.svg"
        alt="Animated cloud and microservices architecture mesh"
        caption="Every service ships inside client-owned repositories with automated Playwright regression, CI/CD, and mutual NDA protection."
      />

      <CleanSection label="All services" title="What we build" intro="Pick a service to see scope, process, stack, pricing and FAQs." wide>
        <CleanIndex
          cols={3}
          items={serviceDetails.map((s) => ({
            href: `/services/${s.slug}`,
            title: s.eyebrow.split("— ")[1] || s.h1,
            text: s.answerFirst,
            meta: `${s.timelineRange.split(" ")[0]} weeks`,
          }))}
        />
      </CleanSection>

      <CinematicBand
        kicker="How we work"
        headline="From first workshop to production, with one accountable team."
        sub="Discovery, design, two-week sprints and a monitored release. You see working software every fortnight."
        backdrop="BUILD"
        tone="dark"
        stats={[
          { value: "80+", label: "engineers" },
          { value: "2 wks", label: "per sprint" },
          { value: "100%", label: "IP yours" },
        ]}
      />

      <CleanSection label="Two ways to engage" title="Fixed scope, or a dedicated team" tone="white">
        <CleanList
          items={[
            { title: "Fixed-price project", text: "A scoped first phase with milestones, a fixed price and a delivery date. Best when requirements are clear." },
            { title: "Dedicated team", text: "Full-time engineers from our team, working inside your tools and billed monthly. Best for ongoing roadmaps." },
          ]}
        />
      </CleanSection>

      <CleanSection label="FAQ" title="Common questions">
        <CleanFaq items={servicesFaqs} />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text="Tell us what you need. We reply with scope, timeline and price, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/hire-developers", label: "Hire engineers instead" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="services_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
