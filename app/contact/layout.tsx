import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Get a Free Software & AI Estimate | Contact SantoGe",
  description:
    "Request a free fixed-price or dedicated team estimate from SantoGe's 80+ engineers. UK-registered, India delivery. NDA first, reply within [NEED: X] hours.",
  alternates: { canonical: "https://santoge.com/contact" },
  openGraph: {
    title: "Contact & Free Project Estimate | SantoGe Technologies",
    description:
      "Start your software, AI, ERP, or dedicated engineering engagement with a mutual NDA and transparent roadmap.",
    url: "https://santoge.com/contact",
    type: "website",
  },
}

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact SantoGe Technologies",
      url: "https://santoge.com/contact",
      mainEntity: {
        "@type": "Organization",
        name: "SantoGe Technologies",
        url: "https://santoge.com",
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
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Contact", item: "https://santoge.com/contact" },
      ],
    },
  ],
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  )
}
