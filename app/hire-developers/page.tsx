import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanIndex, CleanSection, CleanSvgShowcase, CleanTable } from "@/components/clean"
import { hireRoles } from "@/lib/hire-data"
import { hireHubFaqs } from "@/lib/faq-data"

export default function HireDevelopersPage() {
  return (
    <StudioPage watermark="TALENT" clean>
      <CleanHero scene="team"
        label="Hire developers"
        title="Senior engineers, inside your team."
        soft="Within days, not months."
        lead="Skip freelance marketplaces and six-month recruiting cycles. Add permanent AI/ML, Python, React, Node.js or Flutter engineers from our 80+ person team, on a written contract with mutual NDA and full IP transfer."
        primary={{ href: "#get-quote", label: "Request profiles and rates" }}
        secondary={{ href: "/how-we-work", label: "How vetting works" }}
        facts={[
          { label: "Team", value: "80+ permanent engineers" },
          { label: "Overlap", value: "4–6 hours a day with your timezone" },
          { label: "Freelancers", value: "None. Every engineer is in-house" },
        ]}
      />

      <CleanSvgShowcase
        label="Sprint Velocity"
        title="Permanent senior engineers synced to your daily standups"
        src="/images/svg-sprint-velocity.svg"
        alt="Animated sprint velocity and engineering pod delivery"
        caption="80+ in-house engineers across React, Next.js, Python, AI/ML, Node.js, Flutter, QA & DevOps — zero freelance outsourcing."
      />

      <CleanSection label="Roles" title="Choose a specialisation" wide>
        <CleanIndex
          cols={3}
          items={hireRoles.map((r) => ({
            href: `/hire-developers/${r.slug}`,
            title: `Hire ${r.roleName}`,
            text: r.answerFirst,
            meta: r.benchAvailability,
          }))}
        />
      </CleanSection>

      <CinematicBand
        kicker="Dedicated teams"
        headline="They join your stand-ups, your repositories and your release train."
        sub="Permanent engineers with senior code review behind them, not contractors working alone."
        backdrop="HIRE"
        tone="dark"
        stats={[
          { value: "80+", label: "in-house" },
          { value: "4–6h", label: "daily overlap" },
          { value: "0", label: "freelancers" },
        ]}
      />

      <CleanSection label="Honest trade-offs" title="In-house, freelancers, or SantoGe" tone="white" wide>
        <CleanTable
          head={["", "Onshore in-house", "Freelance marketplace", "SantoGe dedicated team"]}
          rows={[
            ["Time to start", "2–5 months recruiting", "1–2 weeks, with vetting risk", "Shortlist and onboarding in days"],
            ["Total cost", "Salary, taxes and recruiter fees", "Low rate, high rework", "40–60% below US/UK onshore"],
            ["QA, DevOps and cover", "Hired separately", "None. Single point of failure", "Peer review and team cover"],
            ["Contract and IP", "Local employment", "Unclear cross-border terms", "Written contract, mutual NDA"],
          ]}
        />
      </CleanSection>

      <CleanSection label="FAQ" title="Questions from CTOs and founders">
        <CleanFaq items={hireHubFaqs} />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Meet your engineers this week."
        text="Tell us the skills you need. We share vetted profiles and rates within 48 hours."
        primary={{ href: "#get-quote", label: "Request profiles" }}
        secondary={{ href: "/pricing", label: "See pricing" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm defaultService="Hire Developers" sourceLabel="hire_developers_hub" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
