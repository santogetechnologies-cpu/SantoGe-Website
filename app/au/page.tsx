import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { getCountryPages } from "@/lib/global-seo-data"

export default function AuPage() {
  const pages = getCountryPages("au")
  return (
    <RegionLanding
      region={countryProfiles.au}
      extraContent={
        <>
          <HeroAuditWidget countryName="Australia" topic="Australia Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="au" contextLabel="Australian Custom Software & AI" />
          <CountryDirectoryHub country="au" pages={pages} />
        </>
      }
    />
  )
}
