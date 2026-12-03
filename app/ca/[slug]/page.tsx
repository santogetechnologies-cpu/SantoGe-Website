import CountryProgrammaticView from "@/components/country-programmatic-view"

export default function CaSlugPage({ params }: { params: { slug: string } }) {
  return <CountryProgrammaticView code="ca" slug={params.slug} />
}
