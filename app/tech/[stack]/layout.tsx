import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { techPractices, techPracticesBySlug } from "@/lib/tech-data"
import { buildFaqSchema } from "@/lib/faq-data"

export function generateStaticParams() {
  return techPractices.map((t) => ({ stack: t.slug }))
}

export async function generateMetadata({ params }: { params: { stack: string } }): Promise<Metadata> {
  const item = techPracticesBySlug[params.stack]
  if (!item) return { title: "Technology Stack Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/tech/${item.slug}`
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    alternates: { canonical },
    openGraph: { title: item.metaTitle, description: item.metaDescription, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title: item.metaTitle, description: item.metaDescription },
  }
}

export default function TechSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { stack: string }
}) {
  const item = techPracticesBySlug[params.stack]
  if (!item) notFound()
  const jsonLd = item
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: item.h1,
            serviceType: item.name,
            description: item.metaDescription,
            provider: { "@type": "Organization", name: "SantoGe Technologies", url: "https://santoge.com" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Tech Stacks", item: "https://santoge.com/tech" },
              { "@type": "ListItem", position: 2, name: item.name, item: `https://santoge.com/tech/${item.slug}` },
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
