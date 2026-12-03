import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Free JSON-LD Schema Generator (Organization, Software, FAQ)",
  description:
    "Generate clean Schema.org JSON-LD markup for SoftwareApplication, Organization, and FAQPage snippets to boost Google rich results and AI citations.",
  alternates: { canonical: "https://santoge.com/tools/json-ld-schema-generator" },
  openGraph: {
    title: "Free JSON-LD Schema Generator | SantoGe Technologies",
    description:
      "Instant Schema.org JSON-LD structured data builder for SaaS, AI apps, B2B organizations, and rich FAQ snippets.",
    url: "https://santoge.com/tools/json-ld-schema-generator",
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "JSON-LD Schema Generator",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      url: "https://santoge.com/tools/json-ld-schema-generator",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Tools", item: "https://santoge.com/tools" },
        { "@type": "ListItem", position: 2, name: "JSON-LD Schema Generator", item: "https://santoge.com/tools/json-ld-schema-generator" },
      ],
    },
  ],
}

export default function JsonLdToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
