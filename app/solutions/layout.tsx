import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Industry Software & AI Solutions Hub",
  description:
    "Targeted software modernization, healthcare portals, fintech ledgers, manufacturing ERPs & private enterprise RAG AI systems. 80+ engineers.",
  alternates: { canonical: "https://santoge.com/solutions" },
  openGraph: {
    title: "High-ROI Software & AI Solutions | SantoGe Technologies",
    description: "Domain-engineered software and AI blueprints built for US, UK, AU, CA, UAE & EU businesses.",
    url: "https://santoge.com/solutions",
    type: "website",
  },
}

const solutionsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Industry Software & AI Solutions",
      url: "https://santoge.com/solutions",
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://santoge.com/solutions" },
      ],
    },
  ],
}

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(solutionsJsonLd) }} />
      {children}
    </>
  )
}
