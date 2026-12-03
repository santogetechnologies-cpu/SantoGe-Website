import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema, securityFaqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "Security, GDPR, SOC 2 & IP Ownership Governance",
  description:
    "How our UK-registered 80-person India engineering team protects IP, GDPR/HIPAA/SOC 2 readiness, private VPC AI & encrypted DevOps pipelines.",
  alternates: { canonical: "https://santoge.com/security-compliance" },
  openGraph: {
    title: "Security, GDPR, SOC 2 & IP Ownership Governance | SantoGe Technologies",
    description:
      "Mutual NDA Day 1, zero public LLM training, encrypted AWS/Azure VPC isolation, and 100% client Git IP ownership.",
    url: "https://santoge.com/security-compliance",
    type: "website",
  },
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
