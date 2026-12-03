import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function UkPage() {
  return <RegionLanding region={countryProfiles.uk} />
}
