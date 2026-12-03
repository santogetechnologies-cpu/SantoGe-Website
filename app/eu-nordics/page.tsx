import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import { countryProfiles } from "@/lib/countries-data"

export default function EuNordicsPage() {
  return (
    <RegionLanding
      region={countryProfiles["eu-nordics"]}
      extraContent={
        <HeroAuditWidget
          countryName="Nordics (Stockholm / Oslo / Copenhagen)"
          topic="Stockholm VPC & SaaS Velocity Audit"
        />
      }
    />
  )
}
