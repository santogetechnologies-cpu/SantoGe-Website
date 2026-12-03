import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function UaePage() {
  return <RegionLanding region={countryProfiles.uae} />
}
