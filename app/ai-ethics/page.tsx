import { StudioPage } from "@/components/studio-shell"
import { CleanCta, CleanHero, CleanList, CleanSection, CleanSvgShowcase } from "@/components/clean"

const sections = [
  {
    label: "Principles",
    title: "What guides our AI work",
    items: [
      { title: "Transparency", text: "Clear communication about what an AI system can and cannot do." },
      { title: "Fairness", text: "Systems designed and tested to avoid bias and discrimination." },
      { title: "Privacy", text: "User data protected and kept confidential." },
      { title: "Accountability", text: "We take responsibility for how our systems behave and the decisions they support." },
    ],
  },
  {
    label: "Human-centred AI",
    title: "AI that supports people, not replaces them",
    items: [
      "Human oversight and control over AI decision-making",
      "Meaningful human involvement in critical decisions",
      "Systems that improve productivity and creativity",
      "Respect for human autonomy and dignity",
      "Consideration of diverse perspectives and needs",
    ],
  },
  {
    label: "Bias",
    title: "Preventing and correcting bias",
    items: [
      "Representative training and evaluation data",
      "Regular bias testing and audits",
      "Development teams with varied perspectives",
      "Continuous monitoring of system outputs",
      "A clear route to report and fix bias",
    ],
  },
  {
    label: "Data governance",
    title: "Responsible use of information",
    items: [
      "Explicit consent for collecting and using data",
      "Data minimisation: only what is needed",
      "Secure storage and transmission",
      "Regular data audits and clean-up",
      "Rights to access, change and delete data",
      "Compliance with international data protection law",
    ],
  },
  {
    label: "Safety",
    title: "Safe and secure systems",
    items: [
      "Rigorous testing before deployment",
      "Fail-safe mechanisms",
      "Regular security assessments and updates",
      "Monitoring for adversarial attacks",
      "Reliable, robust operation",
    ],
  },
]

export default function AIEthicsPage() {
  return (
    <StudioPage watermark="ETHICS" clean>
      <CleanHero scene="neural"
        label="AI ethics"
        title="Responsible AI, by design."
        soft="Built to serve people."
        lead="How we design, build and deploy AI systems that are useful, fair and safe, while respecting individual rights."
      />

      <CleanSvgShowcase label="In practice" title="People stay in control" page="/ai-ethics" alt="Illustration: people stay in control" />

      {sections.map((s, i) => (
        <CleanSection key={s.label} label={s.label} title={s.title} tone={i % 2 ? "white" : "paper"}>
          <CleanList items={s.items} />
        </CleanSection>
      ))}

      <CleanSection label="Always improving" title="An ongoing commitment" tone="white">
        <p className="cl-statement" style={{ fontSize: "clamp(20px, 2vw, 26px)" }}>
          We keep refining these practices through research, client feedback, industry collaboration and emerging standards and regulation.
        </p>
      </CleanSection>

      <CleanCta
        label="Feedback"
        title="Concerns or suggestions?"
        text="Write to ethics@santoge.com or call +91 7708807942. We read every message."
        primary={{ href: "mailto:ethics@santoge.com", label: "Email us", external: true }}
        secondary={{ href: "/security-compliance", label: "Security and compliance" }}
      />
    </StudioPage>
  )
}
