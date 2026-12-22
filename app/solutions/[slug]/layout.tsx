import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { solutionsBySlug, solutionsData } from "@/lib/solutions-data"
import { buildFaqSchema } from "@/lib/faq-data"

export function generateStaticParams() {
  return solutionsData.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const sol = solutionsBySlug[params.slug]
  if (!sol) return { title: "Solution Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/solutions/${sol.slug}`
  return {
    title: sol.metaTitle,
    description: sol.metaDescription,
    alternates: { canonical },
    openGraph: { title: sol.metaTitle, description: sol.metaDescription, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title: sol.metaTitle, description: sol.metaDescription },
  }
}

export default function SolutionSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const sol = solutionsBySlug[params.slug]
  if (!sol) notFound()
  const jsonLd = sol
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: sol.h1,
            serviceType: sol.sector,
            description: sol.metaDescription,
            provider: { "@type": "Organization", name: "SantoGe Technologies", url: "https://santoge.com" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Solutions", item: "https://santoge.com/solutions" },
              { "@type": "ListItem", position: 2, name: sol.sector, item: `https://santoge.com/solutions/${sol.slug}` },
            ],
          },
          buildFaqSchema(sol.faqs),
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
