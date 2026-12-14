import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanSection, CleanShowcase, CleanSvgShowcase, CleanTable } from "@/components/clean"
import { whyFaqs } from "@/lib/faq-data"

export default function WhySantoGePage() {
  return (
    <StudioPage watermark="WHY US" clean>
      <CleanHero scene="focus"
        label="Why SantoGe"
        title="Large enough to deliver."
        soft="Small enough to care."
        lead="With 80 permanent specialists, we field complete AI/ML, QA, design, DevOps and full-stack teams, and our principal architects stay directly involved in your code."
        primary={{ href: "#get-quote", label: "Get a free estimate" }}
        secondary={{ href: "/security-compliance", label: "Security and IP controls" }}
        facts={[
          { label: "Team", value: "80+ permanent staff" },
          { label: "Audit", value: "Free 48-hour architecture audit" },
          { label: "Cadence", value: "Release every two weeks" },
        ]}
      />

      <CleanShowcase label="Full visibility" title="See the work as it happens">
        <LiveInterface kind="sprint" />
      </CleanShowcase>

      <CleanSvgShowcase
        label="In-House Pod"
        title="80+ permanent engineers, zero middleman markups"
        src="/images/blog-software-collaboration.svg"
        alt="Animated distributed UK and India engineering pod collaboration"
      />

      <CleanSection label="Side by side" title="SantoGe, marketplaces and large consultancies" tone="white" wide>
        <CleanTable
          head={["", "SantoGe", "Freelance marketplaces", "Large consultancies"]}
          rows={[
            ["Contract and IP", "Written contract, mutual NDA, IP from day one", "Cross-border contractor risk", "Rigid contracts and change fees"],
            ["Team continuity", "80+ permanent staff across every discipline", "One person, no backup", "Junior turnover on mid-sized accounts"],
            ["Cost", "40–60% below onshore agencies", "Cheap upfront, expensive rework", "Heavy account overhead"],
            ["Speed", "First phase in 6–10 weeks, demos every two weeks", "Slowed by handoffs", "3–6 months before first release"],
          ]}
        />
      </CleanSection>

      <CinematicBand
        kicker="Why SantoGe"
        headline="No freelancers. No black boxes. Just shipped software."
        sub="You see the same board, pull requests and pipeline our engineers use, every day."
        backdrop="WHY"
        tone="dark"
        stats={[
          { value: "80+", label: "permanent staff" },
          { value: "48h", label: "free audit" },
          { value: "2 wks", label: "release cadence" },
        ]}
      />

      <CleanSection label="FAQ" title="Common vendor selection questions">
        <CleanFaq items={whyFaqs} />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="See if we're the right fit."
        text="Tell us about your project. We reply with an honest view, scope and price within 48 hours."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/how-we-work", label: "How we work" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="why_santoge_bottom" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
