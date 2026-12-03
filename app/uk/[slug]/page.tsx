import { notFound } from "next/navigation"
import CountryProgrammaticView from "@/components/country-programmatic-view"
import { getSeoPage } from "@/lib/seo-repository"

export const dynamicParams = true
export const revalidate = 86400

export default async function UkSlugPage({ params }: { params: { slug: string } }) {
  const page = await getSeoPage("uk", params.slug)
  if (!page) notFound()
  return <CountryProgrammaticView code="uk" slug={params.slug} initialPage={page} />
}
