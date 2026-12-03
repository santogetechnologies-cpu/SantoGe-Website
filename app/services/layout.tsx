import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema, servicesFaqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "IT Services Company | Custom Software, AI & ERP (80+ Devs)",
  description:
    "Full-cycle custom software, AI integration, ERP, web/mobile apps, Cloud/DevOps & dedicated developers. UK-registered, India delivery. Get estimate.",
  alternates: { canonical: "https://santoge.com/services" },
  openGraph: {
    title: "Custom Software, AI & Dedicated Engineering Services | SantoGe",
    description:
      "11 specialized engineering services from a UK-registered company with 80+ in-house staff in India.",
    url: "https://santoge.com/services",
    type: "website",
  },
}

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      serviceType: "Custom Software, AI, ERP & Dedicated Engineering",
      provider: {
        "@type": "Organization",
        name: "SantoGe Technologies",
        url: "https://santoge.com",
      },
      areaServed: ["US", "GB", "AU", "CA", "AE", "EU"],
    },
    buildFaqSchema(servicesFaqs),
  ],
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      {children}
    </>
  )
}
