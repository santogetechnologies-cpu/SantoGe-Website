import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Free Software & AI RFP / Scope Generator | SantoGe",
  description:
    "Generate a clean software, ERP, or AI specification brief with integrations, compliance & sprint roadmap in 60 seconds, then request a proposal.",
  alternates: { canonical: "https://santoge.com/rfp-scope-generator" },
  openGraph: {
    title: "Software & AI RFP Scope Generator | SantoGe Technologies",
    description: "Build a vendor-ready technical RFP in 60 seconds and submit under mutual NDA.",
    url: "https://santoge.com/rfp-scope-generator",
    type: "website",
  },
}

const rfpJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SantoGe Software & AI RFP Generator",
  url: "https://santoge.com/rfp-scope-generator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}

export default function RfpGeneratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(rfpJsonLd) }} />
      {children}
    </>
  )
}
