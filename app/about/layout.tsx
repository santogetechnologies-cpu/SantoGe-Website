import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Software Engineering Company — 80+ Team | SantoGe",
  description:
    "UK-registered IT services company with 80+ engineers, AI/ML specialists, QA & DevOps in India. NDA first, 100% IP ownership. Request an estimate.",
  alternates: { canonical: "https://santoge.com/about" },
  openGraph: {
    title: "About SantoGe Technologies — UK-Registered, 80+ India Engineers",
    description:
      "Meet the 80-person engineering, AI/ML, QA, UI/UX, and DevOps delivery team serving US, UK, AU, CA, UAE & EU businesses.",
    url: "https://santoge.com/about",
    type: "website",
  },
}

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "SantoGe Technologies",
      url: "https://santoge.com",
      description:
        "UK-registered software engineering and AI services company with an 80-person development delivery centre in Thiruvananthapuram, India.",
      numberOfEmployees: { "@type": "QuantitativeValue", value: 80 },
      email: "hello@santoge.com",
      telephone: "+91-7708807942",
      address: {
        "@type": "PostalAddress",
        streetAddress: "4th Floor, Capital Towers, Statue, Palayam",
        addressLocality: "Thiruvananthapuram",
        addressRegion: "Kerala",
        postalCode: "695001",
        addressCountry: "IN",
      },
      sameAs: ["[NEED: LinkedIn URL]", "[NEED: Clutch Profile URL]", "[NEED: GoodFirms URL]"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://santoge.com/about" },
      ],
    },
  ],
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  )
}
