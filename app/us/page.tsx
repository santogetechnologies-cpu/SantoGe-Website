import RegionLanding from "@/components/region-landing"
import { countryProfiles } from "@/lib/countries-data"

export default function UsPage() {
  return <RegionLanding region={countryProfiles.us} />
}
