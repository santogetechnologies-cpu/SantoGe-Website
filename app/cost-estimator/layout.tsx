import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Software & AI Cost Estimator | Instant Project Budget Calculator",
  description:
    "Calculate your custom software, AI agent, ERP, web app, or mobile app budget & timeline in 60 seconds. Backed by SantoGe's 80+ engineers.",
  alternates: { canonical: "https://santoge.com/cost-estimator" },
  openGraph: {
    title: "Interactive Software & AI Cost Estimator | SantoGe Technologies",
    description: "Select scope, platforms, and features to get a transparent budget and delivery timeline.",
    url: "https://santoge.com/cost-estimator",
    type: "website",
  },
}

export default function CostEstimatorLayout({ children }: { children: React.ReactNode }) {
  return children
}
