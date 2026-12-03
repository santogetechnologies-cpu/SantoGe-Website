import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function CaPage() {
  return <RegionLanding region={countryProfiles.ca} />
}
