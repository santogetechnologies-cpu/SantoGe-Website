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

const estimatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SantoGe Software & AI Cost Estimator",
  url: "https://santoge.com/cost-estimator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}

export default function CostEstimatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(estimatorJsonLd) }} />
      {children}
    </>
  )
}
