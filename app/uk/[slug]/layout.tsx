import type React from "react"
import type { Metadata } from "next"
import { getCountryPageBySlug, getCountryPages } from "@/lib/global-seo-data"
import { buildCountrySlugJsonLd, buildCountrySlugMetadata } from "@/lib/country-seo-schema"

export function generateStaticParams() {
  return getCountryPages("uk").map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return buildCountrySlugMetadata("uk", params.slug)
}

export default function UkSlugLayout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const jsonLd = buildCountrySlugJsonLd("uk", getCountryPageBySlug("uk", params.slug))
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {children}
    </>
  )
}
