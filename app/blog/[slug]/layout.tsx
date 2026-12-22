import type React from "react"
import { clip, clipSentence } from "@/lib/text"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { blogPostsBySlug, buyerGuides } from "@/lib/blog-data"

export function generateStaticParams() {
  return buyerGuides.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const entry = blogPostsBySlug[params.slug]
  if (!entry) {
    return { title: "Guide Not Found", robots: { index: false, follow: true } }
  }

  const canonical = `https://santoge.com/blog/${params.slug}`
  return {
    title: { absolute: clip(entry.title, 60) },
    description: clipSentence(entry.summary, 155),
    keywords: entry.keywords,
    robots: entry.isBuyerGuide ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: entry.title,
      description: entry.summary,
      publishedTime: entry.date,
      authors: [entry.author],
      section: entry.category,
      images: [{ url: entry.image, alt: entry.title }],
    },
  }
}

export default function BlogSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const entry = blogPostsBySlug[params.slug]
  if (!entry) notFound()
  const wordCount = entry ? entry.content.trim().split(/\s+/).length : 0

  const jsonLd = entry
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            headline: entry.title,
            description: entry.summary,
            datePublished: entry.date,
            dateModified: "2026-12-02",
            articleSection: entry.category,
            wordCount,
            image: `https://santoge.com${entry.image}`,
            author: { "@type": "Person", name: entry.author },
            publisher: {
              "@type": "Organization",
              name: "SantoGe Technologies",
              logo: { "@type": "ImageObject", url: "https://santoge.com/images/santoge-logo.png" },
            },
            mainEntityOfPage: `https://santoge.com/blog/${params.slug}`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Buyer Guides", item: "https://santoge.com/blog" },
              {
                "@type": "ListItem",
                position: 2,
                name: entry.title,
                item: `https://santoge.com/blog/${params.slug}`,
              },
            ],
          },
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
