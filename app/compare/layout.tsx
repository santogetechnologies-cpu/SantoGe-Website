import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "B2B Software, AI & Outsourcing Comparisons",
  description:
    "Unbiased CTO & CFO comparisons: Custom vs Off-the-Shelf SaaS, Dedicated Team vs Fixed Price, Flutter vs React Native, Private RAG vs ChatGPT.",
  alternates: { canonical: "https://santoge.com/compare" },
  openGraph: {
    title: "CTO Build vs Buy & Outsourcing Comparisons | SantoGe Technologies",
    description: "Evidence-backed TCO comparisons across architecture stacks and global hiring models.",
    url: "https://santoge.com/compare",
    type: "website",
  },
}

const compareJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Software Architecture & Delivery Comparisons",
      url: "https://santoge.com/compare",
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Comparisons", item: "https://santoge.com/compare" },
      ],
    },
  ],
}

export default function CompareLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(compareJsonLd) }} />
      {children}
    </>
  )
}
