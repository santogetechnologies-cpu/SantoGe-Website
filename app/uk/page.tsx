import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { COUNTRY_CONFIGS } from "@/lib/global-seo-data"
import { getPrimaryPages } from "@/lib/seo-links"

export default function UkPage() {
  const cfg = COUNTRY_CONFIGS["uk"]
const pages = getPrimaryPages("uk").map(({ slug, h1, badge, matrix, priceRangeLocal }) => ({ slug, h1, badge, matrix, priceRangeLocal }))
  return (
    <RegionLanding
      region={countryProfiles.uk}
      extraContent={
        <>
          <HeroAuditWidget countryName="United Kingdom" topic="UK Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="uk" contextLabel="UK Bespoke Software & AI" />
          <CountryDirectoryHub
            country="uk"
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
