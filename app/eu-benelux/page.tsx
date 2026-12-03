import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import { countryProfiles } from "@/lib/countries-data"

export default function EuBeneluxPage() {
  return (
    <RegionLanding
      region={countryProfiles["eu-benelux"]}
      extraContent={
        <HeroAuditWidget
          countryName="Benelux (Netherlands / Belgium / Luxembourg)"
          topic="Logistics EDI & Multilingual SaaS Audit"
        />
      }
    />
  )
}
