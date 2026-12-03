import CountryProgrammaticView from "@/components/country-programmatic-view"

export default function UsSlugPage({ params }: { params: { slug: string } }) {
  return <CountryProgrammaticView code="us" slug={params.slug} />
}
