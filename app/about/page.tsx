import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanLinks, CleanList, CleanSection, CleanSvgShowcase, CleanTable } from "@/components/clean"

const teamBreakdown = [
  { title: "Full-stack, web and mobile engineers", text: "React, Next.js, Node.js, Python, Flutter and cloud APIs." },
  { title: "AI and ML engineers", text: "LLM agents, RAG knowledge assistants, computer vision and ML pipelines." },
  { title: "UI/UX designers and business analysts", text: "Figma product systems, ERP discovery and domain architecture." },
  { title: "QA automation and DevOps engineers", text: "Playwright end-to-end testing, AWS, Azure and GCP pipelines, SLA monitoring." },
  { title: "Project managers", text: "Agile delivery across US, UK, Australian, Canadian, UAE and European hours." },
]

export default function AboutPage() {
  return (
    <StudioPage watermark="ABOUT" clean>
      <CleanHero scene="orbit"
        label="About SantoGe"
        title="A software engineering studio."
        soft="80+ people, one standard."
        lead="SantoGe Technologies operates in the UK and India, with an 80-person in-house delivery centre in Thiruvananthapuram. We build custom software, AI systems and ERPs for businesses in the USA, UK, Australia, Canada, the UAE and Europe, under NDA and with full code ownership."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/how-we-work", label: "How we work" }}
        facts={[
          { label: "Team", value: "80+ permanent engineers" },
          { label: "Clients in", value: "6 regions worldwide" },
          { label: "Ownership", value: "100% of IP transferred" },
        ]}
      />

      <CinematicBand
        kicker="About SantoGe"
        headline="A permanent team, engineering software that lasts."
        sub="Engineers, designers and architects who work together every day, and are accountable for every release."
        backdrop="TEAM"
        tone="dark"
        stats={[
          { value: "80+", label: "in-house" },
          { value: "6", label: "regions served" },
          { value: "0", label: "freelancers" },
        ]}
      />

      <CleanSvgShowcase
        label="Global Corridor"
        title="UK entity governance paired with our 80+ India engineering centre"
        src="/images/svg-global-corridor.svg"
        alt="Animated global engineering delivery corridor"
      />

      <CleanSection
        label="The team"
        title="Every delivery discipline, in-house"
        intro="We don't subcontract to freelancers. Everyone works to the same engineering standards, review process and QA pipeline."
      >
        <CleanList items={teamBreakdown} />
      </CleanSection>

      <CleanSection label="How we operate" title="Clear, direct and accountable" tone="white" wide>
        <CleanTable
          head={["", ""]}
          rows={[
            ["Where we work", "The United Kingdom and India"],
            ["Delivery centre", "4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001, India"],
            ["Contracts", "A written contract with mutual NDA and full IP assignment"],
            ["Billing", "Invoices in GBP, USD, EUR, AUD, CAD or AED"],
            ["Contact", "hello@santoge.com · +91 7708807942"],
          ]}
        />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Where to next">
        <CleanLinks
          items={[
            { href: "/services", label: "Custom software and AI services", meta: "Services" },
            { href: "/hire-developers", label: "Hire dedicated engineers", meta: "Hire" },
            { href: "/case-studies", label: "Case studies", meta: "Proof" },
            { href: "/cost-estimator", label: "Estimate your budget in 60 seconds", meta: "Tool" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Let's talk about what you're building."
        text="We reply within one business day with next steps, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="about_page" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
