import RegionLanding from "@/components/region-landing"
import HeroAuditWidget from "@/components/hero-audit-widget"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import UsTrustSignals from "@/components/us-trust-signals"
import CountryDirectoryHub from "@/components/country-directory-hub"
import { countryProfiles } from "@/lib/countries-data"
import { getCountryPages } from "@/lib/global-seo-data"

export default function UsPage() {
  const pages = getCountryPages("us")
  return (
    <RegionLanding
      region={countryProfiles.us}
      extraContent={
        <>
          <HeroAuditWidget countryName="United States" topic="US Custom Software & AI" />
          <GlobalCostCalculatorWidget defaultCountry="us" contextLabel="US Custom Software & AI" />
          <UsTrustSignals cityOrTopic="US Decision-Makers" />
          <CountryDirectoryHub country="us" pages={pages} />
        </>
      }
    />
  )
}
