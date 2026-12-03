import { notFound } from "next/navigation"
import CountryProgrammaticView from "@/components/country-programmatic-view"
import { getSeoPage } from "@/lib/seo-repository"

export const dynamicParams = true
export const revalidate = 86400

export default async function AeSlugPage({ params }: { params: { slug: string } }) {
  const page = await getSeoPage("ae", params.slug)
  if (!page) notFound()
  return <CountryProgrammaticView code="ae" slug={params.slug} initialPage={page} />
}
