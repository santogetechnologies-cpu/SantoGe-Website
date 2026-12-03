import type React from "react"
import type { Metadata } from "next"
import { countryProfiles } from "@/lib/countries-data"
import { buildFaqSchema } from "@/lib/faq-data"

const profile = countryProfiles.au

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
  alternates: {
    canonical: "https://santoge.com/au",
    languages: {
      "en-GB": "https://santoge.com/uk",
      "en-US": "https://santoge.com/us",
      "en-AU": "https://santoge.com/au",
      "en-CA": "https://santoge.com/ca",
      "en-AE": "https://santoge.com/uae",
      "x-default": "https://santoge.com/eu",
    },
  },
  openGraph: { title: profile.metaTitle, description: profile.metaDescription, url: "https://santoge.com/au", type: "website" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: profile.h1, areaServed: "AU", provider: { "@type": "Organization", name: "SantoGe Technologies" } },
    buildFaqSchema(profile.faqs),
  ],
}

export default function AuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
