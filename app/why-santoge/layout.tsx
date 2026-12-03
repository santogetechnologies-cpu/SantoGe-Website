import type React from "react"
import type { Metadata } from "next"
import { buildFaqSchema } from "@/lib/faq-data"

export const whyFaqs = [
  {
    question: "What makes an 80-person UK-registered India delivery firm ideal for mid-market companies?",
    answer:
      "You are never pushed down to junior B-teams like at 100,000-person consultancies, never exposed to solo freelancer disappearance risk, and avoid 2–3x onshore agency markups while keeping clean UK corporate governance.",
  },
  {
    question: "Can we speak directly with your engineers and Business Analysts?",
    answer:
      "Yes — no middle-layer gatekeepers. You collaborate directly on Slack/Teams, Jira/Linear, and GitHub with your assigned engineering squad.",
  },
]

export const metadata: Metadata = {
  title: "Why SantoGe | 80+ India Engineers + UK Governance vs Agencies",
  description:
    "Compare SantoGe (UK-registered, 80+ in-house India team) vs global mega-consultancies, costly onshore agencies & risky freelance platforms.",
  alternates: { canonical: "https://santoge.com/why-santoge" },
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
