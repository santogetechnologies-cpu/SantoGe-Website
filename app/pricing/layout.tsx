import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema } from "@/lib/faq-data"

export const pricingFaqs = [
  {
    question: "What are your engagement models and starting prices?",
    answer:
      "We offer Fixed-Scope Delivery (ideal for well-defined MVPs), Dedicated Engineering Teams (monthly retainer billed per sprint), Staff Augmentation (48–72 hr onboarding [NEED: confirm]), and Managed Support SLAs. Final quotes follow technical discovery.",
  },
  {
    question: "How do UK-registered billing and India engineering delivery work together?",
    answer:
      "You contract with our UK-registered company with clear IP assignment and international invoicing in GBP, USD, AUD, CAD, EUR, or AED, while our 80+ full-time engineers execute from our delivery centre in India.",
  },
  {
    question: "Are there hidden fees for PMs, QA, or DevOps?",
    answer:
      "No. Dedicated pods and fixed-scope proposals itemize engineering, QA, UI/UX, and project management effort transparently before kickoff.",
  },
  {
    question: "Can we switch from Fixed-Price to a Dedicated Team after launch?",
    answer:
      "Yes. Many international clients launch v1 fixed-scope and transition seamlessly to a 2–5 person dedicated team for ongoing iterations and AI workflows.",
  },
]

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
