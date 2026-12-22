import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { nicheDetails, nicheDetailsBySlug } from "@/lib/niches-data"
import { buildFaqSchema } from "@/lib/faq-data"

export function generateStaticParams() {
  return nicheDetails.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const niche = nicheDetailsBySlug[params.slug]
  if (!niche) return { title: "Niche Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/niches/${niche.slug}`
  return {
    title: niche.metaTitle,
    description: niche.metaDescription,
    alternates: { canonical },
    openGraph: { title: niche.metaTitle, description: niche.metaDescription, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title: niche.metaTitle, description: niche.metaDescription },
  }
}

export default function NicheSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const niche = nicheDetailsBySlug[params.slug]
  if (!niche) notFound()
  const jsonLd = niche
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: niche.h1,
            serviceType: niche.nicheTag,
            description: niche.metaDescription,
            provider: { "@type": "Organization", name: "SantoGe Technologies", url: "https://santoge.com" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Niches", item: "https://santoge.com/niches" },
              { "@type": "ListItem", position: 2, name: niche.nicheTag, item: `https://santoge.com/niches/${niche.slug}` },
            ],
          },
          buildFaqSchema(niche.faqs),
        ],
      }
    : null

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {children}
    </>
  )
}
