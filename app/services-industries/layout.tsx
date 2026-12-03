import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema, servicesFaqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "IT Services & Industries Directory | SantoGe Technologies",
  description:
    "Explore SantoGe's 11 software/AI services, 6 dedicated engineering roles & 8 regulated industries. UK-registered, 80+ India team. Get a free quote.",
  alternates: { canonical: "https://santoge.com/services-industries" },
  openGraph: {
    title: "IT Services, Hire Teams & Industries | SantoGe Technologies",
    description:
      "Custom software, AI integration, ERP development, and dedicated teams across US, UK, AU, CA, UAE & EU.",
    url: "https://santoge.com/services-industries",
    type: "website",
  },
}

const siJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "SantoGe Services & Industries Directory",
      url: "https://santoge.com/services-industries",
    },
    buildFaqSchema(servicesFaqs),
  ],
}

export default function ServicesIndustriesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siJsonLd) }} />
      {children}
    </>
  )
}
