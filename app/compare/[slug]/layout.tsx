import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { compareBySlug, compareData } from "@/lib/compare-data"
import { buildFaqSchema } from "@/lib/faq-data"

export function generateStaticParams() {
  return compareData.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = compareBySlug[params.slug]
  if (!item) return { title: "Comparison Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/compare/${item.slug}`
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    alternates: { canonical },
    openGraph: { title: item.metaTitle, description: item.metaDescription, url: canonical, type: "article" },
  }
}

export default function CompareSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const item = compareBySlug[params.slug]
  if (!item) notFound()
  const jsonLd = item
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Compare", item: "https://santoge.com/compare" },
              { "@type": "ListItem", position: 2, name: item.h1, item: `https://santoge.com/compare/${item.slug}` },
            ],
          },
          buildFaqSchema(item.faqs),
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
