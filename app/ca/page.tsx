import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { COUNTRY_CONFIGS } from "@/lib/global-seo-data"
import { getPrimaryPages } from "@/lib/seo-links"

export default function CaPage() {
  const cfg = COUNTRY_CONFIGS["ca"]
const pages = getPrimaryPages("ca").map(({ slug, h1, badge, matrix, priceRangeLocal }) => ({ slug, h1, badge, matrix, priceRangeLocal }))
  return (
    <RegionLanding
      region={countryProfiles.ca}
      extraContent={
        <>
          <HeroAuditWidget countryName="Canada" topic="Canada Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="ca" contextLabel="Canadian Custom Software & AI" />
          <CountryDirectoryHub
            country="ca"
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
