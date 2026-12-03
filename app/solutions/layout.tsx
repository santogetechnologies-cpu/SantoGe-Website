import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Industry Software & AI Solutions Hub | SantoGe",
  description:
    "Targeted software modernization, healthcare portals, fintech ledgers, manufacturing ERPs & private enterprise RAG AI systems. 80+ engineers.",
  alternates: { canonical: "https://santoge.com/solutions" },
  openGraph: {
    title: "High-ROI Software & AI Solutions | SantoGe Technologies",
    description: "Domain-engineered software and AI blueprints built for US, UK, AU, CA, UAE & EU businesses.",
    url: "https://santoge.com/solutions",
    type: "website",
  },
}

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children
}
