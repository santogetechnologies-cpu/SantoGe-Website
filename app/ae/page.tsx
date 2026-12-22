import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { COUNTRY_CONFIGS, getCountryPages } from "@/lib/global-seo-data"

export default function AePage() {
  const cfg = COUNTRY_CONFIGS["ae"]
const pages = getCountryPages("ae").map(({ slug, h1, badge, matrix, priceRangeLocal }) => ({ slug, h1, badge, matrix, priceRangeLocal }))
  return (
    <RegionLanding
      region={countryProfiles.uae}
      extraContent={
        <>
          <HeroAuditWidget countryName="United Arab Emirates" topic="UAE Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="ae" contextLabel="UAE Custom Software & AI" />
          <CountryDirectoryHub
            country="ae"
            name={cfg.name}
            shortName={cfg.shortName}
            currencyCode={cfg.currencyCode}
            exampleCity={cfg.cities[0].name}
            pages={pages}
          />
        </>
      }
    />
  )
}
