import type React from "react"
import type { Metadata } from "next"
import { getSeoPage, getStaticBuildSlugsForCountry, MAX_STATIC_PAGES_PER_COUNTRY } from "@/lib/seo-repository"
import { buildCountrySlugJsonLd, buildCountrySlugMetadataAsync } from "@/lib/country-seo-schema"

export const dynamicParams = true
export const revalidate = 86400

export async function generateStaticParams() {
  const slugs = await getStaticBuildSlugsForCountry("ca", MAX_STATIC_PAGES_PER_COUNTRY)
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return buildCountrySlugMetadataAsync("ca", params.slug)
}

export default async function CaSlugLayout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const jsonLd = buildCountrySlugJsonLd("ca", await getSeoPage("ca", params.slug))
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {children}
    </>
  )
}
