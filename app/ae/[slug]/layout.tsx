import type React from "react"
import type { Metadata } from "next"
import { getCountryPageBySlug, getCountryPages } from "@/lib/global-seo-data"
import { buildCountrySlugJsonLd, buildCountrySlugMetadata } from "@/lib/country-seo-schema"

export function generateStaticParams() {
  return getCountryPages("ae").map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return buildCountrySlugMetadata("ae", params.slug)
}

export default function AeSlugLayout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const jsonLd = buildCountrySlugJsonLd("ae", getCountryPageBySlug("ae", params.slug))
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {children}
    </>
  )
}
