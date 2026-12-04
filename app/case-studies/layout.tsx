import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Software, AI & ERP Case Studies",
  description:
    "Explore SantoGe engineering architectures across ERP, RAG AI assistants, SaaS modernization & cloud DevOps. UK & India studio, 80+ India engineers.",
  alternates: { canonical: "https://santoge.com/case-studies" },
  openGraph: {
    title: "Case Studies & Engineering Delivery | SantoGe Technologies",
    description: "Problem, architecture, team, timeline, and verified outcomes from our international deliveries.",
    url: "https://santoge.com/case-studies",
    type: "website",
  },
}

const casesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "SantoGe Engineering Case Studies",
      url: "https://santoge.com/case-studies",
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://santoge.com/case-studies" },
      ],
    },
  ],
}

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(casesJsonLd) }} />
      {children}
    </>
  )
}
