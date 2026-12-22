import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { COUNTRY_CONFIGS, getCountryPages } from "@/lib/global-seo-data"

export default function AuPage() {
  const cfg = COUNTRY_CONFIGS["au"]
const pages = getCountryPages("au").map(({ slug, h1, badge, matrix, priceRangeLocal }) => ({ slug, h1, badge, matrix, priceRangeLocal }))
  return (
    <RegionLanding
      region={countryProfiles.au}
      extraContent={
        <>
          <HeroAuditWidget countryName="Australia" topic="Australia Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="au" contextLabel="Australian Custom Software & AI" />
          <CountryDirectoryHub
            country="au"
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
