import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { getCountryPages } from "@/lib/global-seo-data"

export default function UaePage() {
  const pages = getCountryPages("ae")
  return (
    <RegionLanding
      region={countryProfiles.uae}
      extraContent={
        <>
          <HeroAuditWidget countryName="United Arab Emirates" topic="UAE Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="ae" contextLabel="UAE Custom Software & AI" />
          <CountryDirectoryHub country="ae" pages={pages} />
        </>
      }
    />
  )
}
