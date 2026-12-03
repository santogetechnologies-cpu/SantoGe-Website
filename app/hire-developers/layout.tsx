import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema } from "@/lib/faq-data"

export const hireHubFaqs = [
  {
    question: "How does SantoGe deploy vetted developers without recruiting fees?",
    answer:
      "Because we employ 80+ full-time engineers, AI/ML specialists, QA, designers, PMs, BAs, and DevOps in our India delivery centre, you skip agency markups and long job-board sourcing cycles.",
  },
  {
    question: "Do our engineers overlap with UK, US, Australia, Canada, UAE, and Europe hours?",
    answer:
      "Yes. Engineers align daily standup and collaboration hours to match GMT/BST (UK), CET (EU), EST/PST (USA/Canada), GST (UAE), and AEST (Australia).",
  },
  {
    question: "Do we keep full IP and source code ownership?",
    answer:
      "Yes. Contracting with our UK-registered entity includes mutual NDA protection and 100% source code ownership on every pull request.",
  },
]

export const metadata: Metadata = {
  title: "Hire Pre-Vetted Developers & AI Engineers | 80+ India Bench",
  description:
    "Hire dedicated AI/ML, Python, React, Node.js & Flutter engineers or full agile pods from our 80+ India centre under UK contract. Request CVs & rates.",
  alternates: { canonical: "https://santoge.com/hire-developers" },
  openGraph: {
    title: "Hire Dedicated Developers | SantoGe Technologies",
    description: "Embed full-time vetted developers backed by our 80-person India engineering studio & UK governance.",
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
