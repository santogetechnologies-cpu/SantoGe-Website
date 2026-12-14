import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanSection, CleanSvgShowcase, CleanTable } from "@/components/clean"

const stages = [
  {
    title: "NDA and architecture discovery",
    when: "Week 1",
    text: "Business analysts and solution architects review your workflows, security boundaries, legacy APIs and commercial goals before any sprint begins.",
    out: ["Mutual NDA", "System architecture diagram", "Fixed milestone plan and risk log"],
  },
  {
    title: "Prototype and data contracts",
    when: "Weeks 2–3",
    text: "Clickable Figma prototypes, API contracts and the database schema are signed off with your stakeholders, so nothing expensive is reworked mid-build.",
    out: ["Clickable prototype", "Database and API contracts", "Sprint backlog in Jira or Linear"],
  },
  {
    title: "Two-week sprints with automated QA",
    when: "Weeks 4–10+",
    text: "Engineers, AI/ML, QA and DevOps ship to staging every two weeks, with CI/CD, pull-request reviews and live demos in your timezone.",
    out: ["Staging release every two weeks", "Automated end-to-end and API tests", "Security and dependency scans"],
  },
  {
    title: "Launch, handover and IP transfer",
    when: "Final week",
    text: "Zero-downtime deployment on AWS, Azure or GCP, runbooks, team training and full ownership of the repositories, with optional SLA support.",
    out: ["Full repository ownership", "Infrastructure documentation", "Optional ongoing support"],
  },
]

export default function HowWeWorkPage() {
  return (
    <StudioPage watermark="PROCESS" clean>
      <CleanHero scene="loop"
        label="How we work"
        title="Scope in week one."
        soft="Working software every two weeks."
        lead="Our 80-person in-house team covers engineering, AI/ML, QA, design, project management and DevOps. You get NDA protection, a staging link you can click every fortnight, and full IP transfer."
        primary={{ href: "#get-quote", label: "Book an architecture call" }}
        secondary={{ href: "/pricing", label: "See pricing" }}
        facts={[
          { label: "Week 1", value: "Scope and architecture locked" },
          { label: "Every 2 weeks", value: "Working software on staging" },
          { label: "Day 1", value: "Access to your repositories" },
        ]}
      />

      <CleanSvgShowcase
        label="Delivery Cadence"
        title="Two-week sprints from NDA signoff to monitored launch"
        src="/images/svg-sprint-velocity.svg"
        alt="Animated sprint velocity and engineering pod delivery"
      />

      {stages.map((s, i) => (
        <CleanSection key={s.title} label={`Stage ${i + 1} · ${s.when}`} title={s.title} tone={i % 2 ? "white" : "paper"}>
          <p className="cl-statement" style={{ fontSize: "clamp(20px, 2vw, 26px)" }}>
            {s.text}
          </p>
          <ul className="cl-list" style={{ marginTop: 40 }}>
            {s.out.map((o, j) => (
              <li key={o}>
                <span className="cl-n">{String(j + 1).padStart(2, "0")}</span>
                <div>
                  <p className="cl-plain">{o}</p>
                </div>
              </li>
            ))}
          </ul>
        </CleanSection>
      ))}

      <CinematicBand
        kicker="Across timezones"
        headline="Live reviews in your working hours, wherever you are."
        sub="Stand-ups, demos and code reviews overlap with the UK, Europe, North America, the UAE and Australia."
        backdrop="PROCESS"
        tone="dark"
        stats={[
          { value: "5–6h", label: "UK overlap" },
          { value: "6h+", label: "Australia" },
          { value: "Full day", label: "UAE" },
        ]}
      />

      <CleanSection label="By region" title="Billing and overlap" tone="white" wide>
        <CleanTable
          head={["Region", "Billing and compliance", "Daily live window"]}
          rows={[
            ["United Kingdom", "GBP · UK GDPR", "8:30 AM – 2:30 PM GMT"],
            ["United States", "USD · SOC 2 and HIPAA-ready practices", "8:00 AM – 12:30 PM EST"],
            ["Australia", "AUD · Privacy Act aligned", "6+ hours (AEST / AEDT)"],
            ["Canada, Europe, UAE", "CAD, EUR, AED · PIPEDA and GDPR", "Full UAE and EU overlap"],
          ]}
        />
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
            <MultiStepEnquiryForm sourceLabel="how_we_work" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
