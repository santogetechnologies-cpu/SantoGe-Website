import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { getCountryPages } from "@/lib/global-seo-data"

export default function CaPage() {
  const pages = getCountryPages("ca")
  return (
    <RegionLanding
      region={countryProfiles.ca}
      extraContent={
        <>
          <HeroAuditWidget countryName="Canada" topic="Canada Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="ca" contextLabel="Canadian Custom Software & AI" />
          <CountryDirectoryHub country="ca" pages={pages} />
        </>
      }
    />
  )
}
