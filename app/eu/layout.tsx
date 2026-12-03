import type React from "react"
import type { Metadata } from "next"
import { countryProfiles } from "@/lib/countries-data"
import { buildFaqSchema } from "@/lib/faq-data"

const profile = countryProfiles.eu
const sharedLanguages = {
  "en-GB": "https://santoge.com/uk",
  "en-US": "https://santoge.com/us",
  "en-AU": "https://santoge.com/au",
  "en-CA": "https://santoge.com/ca",
  "en-AE": "https://santoge.com/ae",
  "x-default": "https://santoge.com/eu",
}

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
  alternates: { canonical: "https://santoge.com/eu", languages: sharedLanguages },
  openGraph: { title: profile.metaTitle, description: profile.metaDescription, url: "https://santoge.com/eu", type: "website" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: profile.h1, areaServed: "EU", provider: { "@type": "Organization", name: "SantoGe Technologies" } },
    buildFaqSchema(profile.faqs),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Europe CET Engineering", item: "https://santoge.com/eu" },
      ],
    },
  ],
}

export default function EuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
