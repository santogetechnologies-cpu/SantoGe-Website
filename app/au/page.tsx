import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function AuPage() {
  return <RegionLanding region={countryProfiles.au} />
}
