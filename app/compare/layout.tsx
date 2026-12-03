import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "B2B Software, AI & Outsourcing Comparisons | SantoGe",
  description:
    "Unbiased CTO & CFO comparisons: Custom vs Off-the-Shelf SaaS, Dedicated Team vs Fixed Price, Flutter vs React Native, Private RAG vs ChatGPT.",
  alternates: { canonical: "https://santoge.com/compare" },
}

export default function CompareLayout({ children }: { children: React.ReactNode }) {
  return children
}
