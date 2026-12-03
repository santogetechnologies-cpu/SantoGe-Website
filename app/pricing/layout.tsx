import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema, pricingFaqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "IT Services Pricing & Engagement Models | Dedicated Teams & Fixed-Price",
  description:
    "Transparent software & AI engagement models from SantoGe: fixed-price MVPs, dedicated developer teams, and support SLAs. 80+ engineers, NDA first.",
  alternates: { canonical: "https://santoge.com/pricing" },
  openGraph: {
    title: "Software & AI Development Pricing | SantoGe Technologies",
    description: "Compare Fixed-Price, Dedicated Engineering Pods, and Staff Augmentation models.",
    url: "https://santoge.com/pricing",
    type: "website",
  },
}

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "SantoGe Technologies Pricing & Engagement Models",
      url: "https://santoge.com/pricing",
    },
    buildFaqSchema(pricingFaqs),
  ],
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />
      {children}
    </>
  )
}
