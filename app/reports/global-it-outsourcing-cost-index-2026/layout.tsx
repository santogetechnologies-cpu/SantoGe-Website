import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "2026 Global IT Outsourcing & Software Cost Index | SantoGe",
  description:
    "Proprietary 2026 software development cost benchmark across USA (USD), UK (GBP), UAE (AED), Canada (CAD), Australia (AUD), and dedicated India pods.",
  alternates: {
    canonical: "https://santoge.com/reports/global-it-outsourcing-cost-index-2026",
  },
  openGraph: {
    title: "2026 Global IT Outsourcing & Software Cost Index (US vs UK vs UAE vs India)",
    description:
      "Compare onshore developer costs, MVP budgets, ERP milestones, and AI RAG deployment costs across 5 countries in 2026.",
    url: "https://santoge.com/reports/global-it-outsourcing-cost-index-2026",
    type: "article",
  },
}

const reportJsonLd = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "2026 Global IT Outsourcing & Software Development Cost Index",
  headline: "US vs UK vs UAE vs Canada vs Australia Software Engineering Cost Benchmark (2026)",
  datePublished: "2026-12-03",
  author: {
    "@type": "Organization",
    name: "SantoGe Technologies",
    url: "https://santoge.com",
  },
  about: [
    "Software Development Cost Index 2026",
    "US vs India Outsourcing Economics",
    "UK GBP Bespoke Software Pricing",
    "UAE AED Custom ERP and FinTech Cost",
  ],
}

export default function GlobalCostIndexLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reportJsonLd) }} />
      {children}
    </>
  )
}
