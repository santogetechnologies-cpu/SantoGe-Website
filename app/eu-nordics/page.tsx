import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function EuNordicsPage() {
  return <RegionLanding region={countryProfiles["eu-nordics"]} />
}
