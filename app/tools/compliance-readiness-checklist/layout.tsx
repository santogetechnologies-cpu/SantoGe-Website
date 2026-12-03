import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SOC 2, GDPR, HIPAA & UAE PDPL Compliance Checklist",
  description:
    "Interactive 2026 software security & regional residency readiness checklist for SOC 2 Type II, UK/EU GDPR, healthcare HIPAA, and UAE PDPL.",
  alternates: { canonical: "https://santoge.com/tools/compliance-readiness-checklist" },
  openGraph: {
    title: "Security & Compliance Readiness Checklist | SantoGe Technologies",
    description:
      "Audit your SaaS or enterprise AI controls against SOC 2, GDPR, HIPAA, and UAE PDPL requirements in minutes.",
    url: "https://santoge.com/tools/compliance-readiness-checklist",
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Compliance Readiness Checklist",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Any",
      url: "https://santoge.com/tools/compliance-readiness-checklist",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Tools", item: "https://santoge.com/tools" },
        { "@type": "ListItem", position: 2, name: "Compliance Checklist", item: "https://santoge.com/tools/compliance-readiness-checklist" },
      ],
    },
  ],
}

export default function ComplianceToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
