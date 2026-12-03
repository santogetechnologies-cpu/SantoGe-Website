import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "High-Demand Engineering Niches | Compliance, MCP, ERP & AI",
  description:
    "Specialized low-supply engineering blueprints: EU AI Act RAG, enterprise MCP servers, Excel-to-Cloud ERPs, SOC 2 SaaS hardening & FHIR integrations.",
  alternates: { canonical: "https://santoge.com/niches" },
  openGraph: {
    title: "Specialized Engineering Niches | SantoGe Technologies",
    description:
      "Private RAG AI, MCP enterprise servers, FHIR clinical APIs, multi-tenant SOC 2 upgrades & Excel-to-ERP migrations.",
    url: "https://santoge.com/niches",
    type: "website",
  },
}

const nichesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "High-Demand Software & AI Engineering Niches",
      url: "https://santoge.com/niches",
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Niches", item: "https://santoge.com/niches" },
      ],
    },
  ],
}

export default function NichesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(nichesJsonLd) }} />
      {children}
    </>
  )
}
