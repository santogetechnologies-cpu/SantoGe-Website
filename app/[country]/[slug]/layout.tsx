import fs from "node:fs"
import path from "node:path"
import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAllCountryCodes } from "@/lib/global-seo-data"
import {
  getSeoPage,
  getStaticBuildSlugsForCountry,
  isValidCountryCode,
  MAX_STATIC_PAGES_PER_COUNTRY,
} from "@/lib/seo-repository"
import { buildCountrySlugJsonLd, buildCountrySlugMetadataAsync } from "@/lib/country-seo-schema"

export const dynamicParams = true
export const revalidate = 86400

export async function generateStaticParams() {
  const allParams: { country: string; slug: string }[] = []

  for (const code of getAllCountryCodes()) {
    // Skip emitting duplicate build paths while legacy app/<country>/[slug] folders still exist on disk
    const legacyDir = path.join(process.cwd(), "app", code, "[slug]")
    if (fs.existsSync(legacyDir)) continue

    const slugs = await getStaticBuildSlugsForCountry(code, MAX_STATIC_PAGES_PER_COUNTRY)
    for (const slug of slugs) {
      allParams.push({ country: code, slug })
    }
  }

  return allParams
}

export async function generateMetadata({
  params,
}: {
  params: { country: string; slug: string }
}): Promise<Metadata> {
  if (!isValidCountryCode(params.country)) {
    return { title: "Not Found | SantoGe", robots: { index: false, follow: false } }
  }
  return buildCountrySlugMetadataAsync(params.country, params.slug)
}

export default async function UnifiedCountrySlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { country: string; slug: string }
}) {
  if (!isValidCountryCode(params.country)) {
    notFound()
  }

  const page = await getSeoPage(params.country, params.slug)
  const jsonLd = buildCountrySlugJsonLd(params.country, page)

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {children}
    </>
  )
}
