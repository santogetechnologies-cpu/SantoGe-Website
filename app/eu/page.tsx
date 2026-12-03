import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import { countryProfiles } from "@/lib/countries-data"

export default function EuPage() {
  return (
    <RegionLanding
      region={countryProfiles.eu}
      extraContent={
        <HeroAuditWidget
          countryName="Europe (EU · EUR)"
          topic="EU GDPR Architecture & Engineering Audit"
        />
      }
    />
  )
}
