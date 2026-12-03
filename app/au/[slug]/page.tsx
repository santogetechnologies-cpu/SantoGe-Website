import CountryProgrammaticView from "@/components/country-programmatic-view"

export default function AuSlugPage({ params }: { params: { slug: string } }) {
  return <CountryProgrammaticView code="au" slug={params.slug} />
}
