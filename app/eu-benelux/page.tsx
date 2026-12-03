import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function EuBeneluxPage() {
  return <RegionLanding region={countryProfiles["eu-benelux"]} />
}
