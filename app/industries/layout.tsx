import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Industry Software & AI Solutions | Healthcare, Finance & Retail",
  description:
    "Custom software, AI integration & ERP development tailored for Healthcare, Retail, Finance, Manufacturing, Education & Logistics. 80+ engineers.",
  alternates: { canonical: "https://santoge.com/industries" },
  openGraph: {
    title: "Industry IT Solutions | SantoGe Technologies",
    description:
      "Domain-specific software engineering, ERP modernization & AI workflows for international businesses.",
    url: "https://santoge.com/industries",
    type: "website",
  },
}

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children
}
