import type { Metadata } from "next"
import { StudioPage } from "@/components/studio-shell"
import { CleanCta, CleanHero, CleanIndex, CleanLinks, CleanSection } from "@/components/clean"

export const metadata: Metadata = {
  title: "Free Software & Cloud Tools for CTOs",
  description:
    "Free interactive browser tools for technical founders: JSON-LD Schema Generator, AWS vs. Azure Cost Estimator, and GDPR/HIPAA/FCA Compliance Checklist.",
  alternates: { canonical: "https://santoge.com/tools" },
  openGraph: {
    title: "Free Engineering & Architecture Tools | SantoGe Technologies",
    description:
      "Browser-based CTO tools for JSON-LD schema generation, AWS vs Azure monthly budgets, and SOC 2/GDPR compliance scoring.",
    url: "https://santoge.com/tools",
    type: "website",
  },
}

const TOOLS = [
  {
    href: "/tools/json-ld-schema-generator",
    meta: "Technical SEO",
    title: "JSON-LD schema generator",
    text: "Generate Service, PriceSpecification and FAQ structured data for Google rich results and AI search.",
  },
  {
    href: "/tools/aws-vs-azure-cost-estimator",
    meta: "Cloud cost",
    title: "AWS vs Azure cost estimator",
    text: "Compare monthly compute, managed PostgreSQL, egress and LLM inference spend side by side.",
  },
  {
    href: "/tools/compliance-readiness-checklist",
    meta: "Security",
    title: "Compliance readiness checklist",
    text: "Score your architecture against 8 production security controls for GDPR, HIPAA, FINRA, FCA and DIFC.",
  },
  {
    href: "/cost-estimator",
    meta: "Budget",
    title: "Software cost estimator",
    text: "Pick platforms, features and compliance level, and see an indicative build cost in about a minute.",
  },
  {
    href: "/roi-calculator",
    meta: "Business case",
    title: "ROI calculator",
    text: "Model the 12-month impact of a dedicated team and automated back-office work.",
  },
  {
    href: "/rfp-scope-generator",
    meta: "Procurement",
    title: "RFP and scope generator",
    text: "Turn your goals, integrations and compliance needs into an engineering brief you can copy.",
  },
]

export default function ToolsHubPage() {
  return (
    <StudioPage watermark="TOOLS" clean>
      <CleanHero
        art="/tools"
        label="Free tools"
        title="Calculators and checklists for technical buyers."
        soft="Free, no sign-up."
        lead="Built by our 80-person engineering team for CTOs, founders and product leads planning a build in the USA, UK, UAE, Canada or Australia."
        primary={{ href: "/cost-estimator", label: "Estimate a build" }}
        secondary={{ href: "/free-architecture-audit", label: "Free architecture audit" }}
      />

      <CleanSection label={`${TOOLS.length} tools`} title="Choose a tool" wide>
        <CleanIndex cols={3} items={TOOLS} />
      </CleanSection>

      <CleanSection label="By country" title="Engineering directories" tone="white">
        <CleanLinks
          items={[
            { href: "/us", label: "United States", meta: "USD" },
            { href: "/uk", label: "United Kingdom", meta: "GBP" },
            { href: "/ae", label: "United Arab Emirates", meta: "AED" },
            { href: "/ca", label: "Canada", meta: "CAD" },
            { href: "/au", label: "Australia", meta: "AUD" },
            { href: "/reports/global-it-outsourcing-cost-index-2026", label: "2026 global cost index", meta: "Report" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text="Tell us what you need. We reply with scope, timeline and price, under mutual NDA."
        primary={{ href: "/contact", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />
    </StudioPage>
  )
}
