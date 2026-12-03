import CountryProgrammaticView from "@/components/country-programmatic-view"

export default function AeSlugPage({ params }: { params: { slug: string } }) {
  return <CountryProgrammaticView code="ae" slug={params.slug} />
}
