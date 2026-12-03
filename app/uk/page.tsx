import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { getCountryPages } from "@/lib/global-seo-data"

export default function UkPage() {
  const pages = getCountryPages("uk")
  return (
    <RegionLanding
      region={countryProfiles.uk}
      extraContent={
        <>
          <HeroAuditWidget countryName="United Kingdom" topic="UK Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="uk" contextLabel="UK Bespoke Software & AI" />
          <CountryDirectoryHub country="uk" pages={pages} />
        </>
      }
    />
  )
}
