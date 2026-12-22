import type React from "react"
import { clip, clipSentence } from "@/lib/text"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { caseStudies, caseStudiesBySlug } from "@/lib/case-studies-data"

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudiesBySlug[params.slug]
  if (!study) return { title: "Case Study Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/case-studies/${study.slug}`
  return {
    title: { absolute: `${clip(study.title, 48)} | Case Study` },
    description: clipSentence(`${study.industry}: ${study.problem}`, 155),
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
  if (!study) notFound()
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
