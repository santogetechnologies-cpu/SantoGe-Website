import type React from "react"
import type { Metadata } from "next"
import { caseStudies, caseStudiesBySlug } from "@/lib/case-studies-data"

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudiesBySlug[params.slug]
  if (!study) return { title: "Case Study Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/case-studies/${study.slug}`
  return {
    title: `${study.title} | Case Study`,
    description: `${study.industry}: ${study.problem.slice(0, 110)} Explore stack, timeline & delivery.`,
    alternates: { canonical },
    openGraph: {
      title: `${study.title} | SantoGe Technologies`,
      description: study.solution,
      url: canonical,
      type: "article",
    },
  }
}

export default function CaseStudySlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const study = caseStudiesBySlug[params.slug]
  const jsonLd = study
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Case Studies", item: "https://santoge.com/case-studies" },
          {
            "@type": "ListItem",
            position: 2,
            name: study.title,
            item: `https://santoge.com/case-studies/${study.slug}`,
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
