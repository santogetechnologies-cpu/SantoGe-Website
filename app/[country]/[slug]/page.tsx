import { notFound } from "next/navigation"
import CountryProgrammaticView from "@/components/country-programmatic-view"
import { getSeoPage, isValidCountryCode } from "@/lib/seo-repository"

export const dynamicParams = true
export const revalidate = 86400

export default async function UnifiedCountrySlugPage({
  params,
}: {
  params: { country: string; slug: string }
}) {
  if (!isValidCountryCode(params.country)) {
    notFound()
  }

  const page = await getSeoPage(params.country, params.slug)
  if (!page) {
    notFound()
  }

  return <CountryProgrammaticView code={params.country} slug={params.slug} initialPage={page} />
}
