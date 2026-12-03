import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AWS vs Azure Monthly Cloud Cost Estimator (2026)",
  description:
    "Compare estimated AWS vs Microsoft Azure monthly infrastructure spend for compute, managed PostgreSQL, AI endpoints, and FinOps savings.",
  alternates: { canonical: "https://santoge.com/tools/aws-vs-azure-cost-estimator" },
  openGraph: {
    title: "AWS vs Azure Monthly Cloud Cost Estimator | SantoGe Technologies",
    description:
      "Model side-by-side AWS and Azure production cluster bills plus reserved instance FinOps cost reductions.",
    url: "https://santoge.com/tools/aws-vs-azure-cost-estimator",
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "AWS vs Azure Cloud Cost Estimator",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      url: "https://santoge.com/tools/aws-vs-azure-cost-estimator",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Tools", item: "https://santoge.com/tools" },
        { "@type": "ListItem", position: 2, name: "AWS vs Azure Cost Estimator", item: "https://santoge.com/tools/aws-vs-azure-cost-estimator" },
      ],
    },
  ],
}

export default function AwsAzureToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
