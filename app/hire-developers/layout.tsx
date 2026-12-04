import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema, hireHubFaqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "Hire Pre-Vetted Developers & AI Engineers | 80+ India Bench",
  description:
    "Hire dedicated AI/ML, Python, React, Node.js & Flutter engineers or full agile pods from our 80+ India centre under UK contract. Request CVs & rates.",
  alternates: { canonical: "https://santoge.com/hire-developers" },
  openGraph: {
    title: "Hire Dedicated Developers | SantoGe Technologies",
    description: "Embed full-time vetted developers backed by our 80-person India engineering studio & owner-led governance.",
    url: "https://santoge.com/hire-developers",
    type: "website",
  },
}

const hireHubJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      serviceType: "Dedicated Software Engineers & Staff Augmentation",
      provider: { "@type": "Organization", name: "SantoGe Technologies", url: "https://santoge.com" },
    },
    buildFaqSchema(hireHubFaqs),
  ],
}

export default function HireDevelopersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hireHubJsonLd) }} />
      {children}
    </>
  )
}
