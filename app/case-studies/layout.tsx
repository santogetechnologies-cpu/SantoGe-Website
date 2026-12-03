import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Software, AI & ERP Case Studies | SantoGe Technologies",
  description:
    "Explore SantoGe engineering architectures across ERP, RAG AI assistants, SaaS modernization & cloud DevOps. UK-registered, 80+ India engineers.",
  alternates: { canonical: "https://santoge.com/case-studies" },
  openGraph: {
    title: "Case Studies & Engineering Delivery | SantoGe Technologies",
    description: "Problem, architecture, team, timeline, and verified outcomes from our international deliveries.",
    url: "https://santoge.com/case-studies",
    type: "website",
  },
}

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children
}
