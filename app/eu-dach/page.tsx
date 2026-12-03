import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import { countryProfiles } from "@/lib/countries-data"

export default function EuDachPage() {
  return (
    <RegionLanding
      region={countryProfiles["eu-dach"]}
      extraContent={
        <HeroAuditWidget
          countryName="DACH (Germany / Austria / Switzerland)"
          topic="DSGVO Frankfurt Cloud & ERP Audit"
        />
      }
    />
  )
}
