import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema } from "@/lib/faq-data"

export const securityFaqs = [
  {
    question: "Does SantoGe sign a mutual NDA before viewing code repositories or product decks?",
    answer:
      "Yes. Check 'Send mutual NDA first' in any estimate form and our UK-registered entity prepares NDA documentation before technical discovery begins.",
  },
  {
    question: "Can all databases and AI inference stay inside EU, UK, US, Australia, Canada, or UAE regions?",
    answer:
      "Yes. Infrastructure deploys inside your own AWS, Azure, or GCP accounts pinned strictly to your required compliance region (e.g., Frankfurt eu-central-1, London eu-west-2, Stockholm eu-north-1, Sydney ap-southeast-2, or US East).",
  },
  {
    question: "How does AI code avoid training public LLM weights?",
    answer:
      "We integrate enterprise zero-data-retention APIs (Azure OpenAI, AWS Bedrock, Anthropic Enterprise, or self-hosted VPC endpoints) with PII redaction and role-level ACL filters.",
  },
]

export const metadata: Metadata = {
  title: "Security, GDPR, SOC 2 & IP Ownership Governance | SantoGe",
  description:
    "How our UK-registered 80-person India engineering team protects IP, GDPR/HIPAA/SOC 2 readiness, private VPC AI & encrypted DevOps pipelines.",
  alternates: { canonical: "https://santoge.com/security-compliance" },
}

const secJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "SantoGe Security, Compliance & IP Protection",
      url: "https://santoge.com/security-compliance",
    },
    buildFaqSchema(securityFaqs),
  ],
}

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(secJsonLd) }} />
      {children}
    </>
  )
}
