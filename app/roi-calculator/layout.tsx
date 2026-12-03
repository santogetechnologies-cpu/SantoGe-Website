import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Software & AI Automation ROI Calculator | SantoGe",
  description:
    "Calculate how much UK-registered India engineering delivery & AI workflow automation can save vs onshore agency fees or manual ops hours.",
  alternates: { canonical: "https://santoge.com/roi-calculator" },
  openGraph: {
    title: "Software & AI Automation ROI Calculator | SantoGe",
    description: "Model engineering cost savings & automation payback period interactively.",
    url: "https://santoge.com/roi-calculator",
    type: "website",
  },
}

const roiJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SantoGe Software & AI ROI Calculator",
  url: "https://santoge.com/roi-calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}

export default function RoiCalculatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(roiJsonLd) }} />
      {children}
    </>
  )
}
