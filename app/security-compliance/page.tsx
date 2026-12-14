import { StudioPage } from "@/components/studio-shell"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanFaq, CleanHero, CleanList, CleanSection, CleanShowcase, CleanSvgShowcase } from "@/components/clean"
import { securityFaqs } from "@/lib/faq-data"

const controls = [
  {
    title: "Contractual IP & Mutual NDA Governance",
    points: [
      "Enforceable contractual IP ownership assigning every repository commit to your organization",
      "Standard mutual NDA executed prior to sharing sensitive briefs or repositories",
      "Direct ownership inside your GitHub/GitLab, AWS, Azure, and GCP accounts from Day 1",
    ],
  },
  {
    title: "Application & Database Isolation (SOC 2 / GDPR Conscious)",
    points: [
      "PostgreSQL Row-Level Security (RLS) preventing cross-tenant data access",
      "SAML 2.0 / OIDC Enterprise SSO (Okta, Microsoft Entra ID) & RBAC permission gates",
      "Encrypted secrets management, TLS 1.3 in transit, KMS encryption at rest & audit trails",
    ],
  },
  {
    title: "Private VPC AI & Zero Model Training",
    points: [
      "Azure OpenAI regional EU/UK/US or AWS Bedrock VPC endpoints with zero training retention",
      "Automated PII detection & redaction prior to external LLM prompting",
      "Document ACL permission verification at vector retrieval time before context enters prompts",
    ],
  },
  {
    title: "Secure SDLC, Automated QA & CI/CD",
    points: [
      "Mandatory pull-request peer review across our 80+ engineering team — zero unreviewed deploys",
      "Automated dependency CVE scanning, parameterized queries & OWASP API checks",
      "Terraform Infrastructure-as-Code with staging-to-production release parity",
    ],
  },
]

export default function SecurityCompliancePage() {
  return (
    <StudioPage watermark="SECURITY" clean>
      <CleanHero scene="shield"
        label="Security and compliance"
        title="Your code, your cloud, your data."
        soft="Kept where it belongs."
        lead="Every commit lands in your repositories, cloud deployments stay pinned to your region, and a written contract covers NDA and IP assignment from day one."
        primary={{ href: "#get-quote", label: "Talk to an architect" }}
        secondary={{ href: "/free-architecture-audit", label: "Free security and cloud audit" }}
        facts={[
          { label: "IP", value: "100% assigned to you" },
          { label: "Data residency", value: "EU, UK, US or UAE regions" },
          { label: "Frameworks", value: "GDPR · HIPAA · SOC 2 practices" },
        ]}
      />

      <CleanShowcase label="Continuous controls" title="Security you can see in real time">
        <LiveInterface kind="compliance" />
      </CleanShowcase>

      <CleanSvgShowcase
        label="Security Vault"
        title="Encrypted VPC isolation, PostgreSQL RLS and 100% IP transfer"
        src="/images/svg-security-vault.svg"
        alt="Animated enterprise security and compliance vault"
      />

      {controls.map((c, i) => (
        <CleanSection key={c.title} label={`Control ${String(i + 1).padStart(2, "0")}`} title={c.title} tone={i % 2 ? "paper" : "white"}>
          <CleanList items={c.points} />
        </CleanSection>
      ))}

      <CleanSection label="FAQ" title="Procurement and DPO questions" tone="white">
        <CleanFaq items={securityFaqs} />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Need our controls before you share a brief?"
        text="We sign a mutual NDA first, then walk your team through our security and delivery controls."
        primary={{ href: "#get-quote", label: "Request an NDA" }}
        secondary={{ href: "/niches/iso-27001-soc2-multi-tenant-saas-remediation", label: "SOC 2 hardening service" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="security_compliance_bottom" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
