import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function EuDachPage() {
  return <RegionLanding region={countryProfiles["eu-dach"]} />
}
