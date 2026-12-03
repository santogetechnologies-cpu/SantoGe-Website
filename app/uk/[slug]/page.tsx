import CountryProgrammaticView from "@/components/country-programmatic-view"

export default function UkSlugPage({ params }: { params: { slug: string } }) {
  return <CountryProgrammaticView code="uk" slug={params.slug} />
}
