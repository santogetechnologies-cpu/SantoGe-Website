import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema, whyFaqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "Why SantoGe — 80+ India Engineers + Owner-Led Governance vs Agencies",
  description:
    "Compare SantoGe (UK & India studio, 80+ in-house India team) vs global mega-consultancies, costly onshore agencies & risky freelance platforms.",
  alternates: { canonical: "https://santoge.com/why-santoge" },
  openGraph: {
    title: "Why SantoGe | 80+ Engineers · UK & India",
    description:
      "Head-to-head comparison against onshore domestic agencies, freelance marketplaces, and enterprise consultancies.",
    url: "https://santoge.com/why-santoge",
    type: "website",
  },
}

const whyJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: "Why Choose SantoGe Technologies", url: "https://santoge.com/why-santoge" },
    buildFaqSchema(whyFaqs),
  ],
}

export default function WhySantoGeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(whyJsonLd) }} />
      {children}
    </>
  )
}
