import { notFound } from "next/navigation"
import CountryProgrammaticView from "@/components/country-programmatic-view"
import { getSeoPage } from "@/lib/seo-repository"

export const dynamicParams = true
export const revalidate = 86400

export default async function AuSlugPage({ params }: { params: { slug: string } }) {
  const page = await getSeoPage("au", params.slug)
  if (!page) notFound()
  return <CountryProgrammaticView code="au" slug={params.slug} initialPage={page} />
}
