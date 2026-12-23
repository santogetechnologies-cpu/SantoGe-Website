import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import UsTrustSignals from "@/components/us-trust-signals"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { COUNTRY_CONFIGS } from "@/lib/global-seo-data"
import { getPrimaryPages } from "@/lib/seo-links"

export default function UsPage() {
  const cfg = COUNTRY_CONFIGS["us"]
const pages = getPrimaryPages("us").map(({ slug, h1, badge, matrix, priceRangeLocal }) => ({ slug, h1, badge, matrix, priceRangeLocal }))
  return (
    <RegionLanding
      region={countryProfiles.us}
      extraContent={
        <>
          <HeroAuditWidget countryName="United States" topic="US Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="us" contextLabel="US Custom Software & AI" />
          <UsTrustSignals cityOrTopic="US Decision-Makers" />
          <CountryDirectoryHub
            country="us"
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
