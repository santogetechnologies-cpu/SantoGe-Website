import type React from "react"
import type { Metadata } from "next"
import { countryProfiles } from "@/lib/countries-data"
import { buildFaqSchema } from "@/lib/faq-data"

const profile = countryProfiles.uae

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
  alternates: {
    canonical: "https://santoge.com/ae",
    languages: {
      "en-AE": "https://santoge.com/ae",
      "en-US": "https://santoge.com/us",
      "en-GB": "https://santoge.com/uk",
      "en-CA": "https://santoge.com/ca",
      "en-AU": "https://santoge.com/au",
      "x-default": "https://santoge.com/ae",
    },
  },
  openGraph: { title: profile.metaTitle, description: profile.metaDescription, url: "https://santoge.com/ae", type: "website" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://santoge.com/#organization",
      name: "SantoGe Technologies",
      url: "https://santoge.com",
      email: "contact@santoge.com",
      telephone: "+91-7708807942",
      areaServed: ["AE", "US", "GB", "CA", "AU", "EU"],
    },
    {
      "@type": "Service",
      name: profile.h1,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      provider: { "@id": "https://santoge.com/#organization" },
    },
    buildFaqSchema(profile.faqs),
  ],
}

export default function AeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
