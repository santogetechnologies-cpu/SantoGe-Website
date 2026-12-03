import type React from "react"
import type { Metadata } from "next"
import { countryProfiles } from "@/lib/countries-data"
import { buildFaqSchema } from "@/lib/faq-data"

const profile = countryProfiles["eu-nordics"]

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
  alternates: { canonical: "https://santoge.com/eu-nordics" },
  openGraph: { title: profile.metaTitle, description: profile.metaDescription, url: "https://santoge.com/eu-nordics", type: "website" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: profile.h1, areaServed: ["SE", "NO", "DK", "FI"], provider: { "@type": "Organization", name: "SantoGe Technologies" } },
    buildFaqSchema(profile.faqs),
  ],
}

export default function EuNordicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
