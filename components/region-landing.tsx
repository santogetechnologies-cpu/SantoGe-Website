import type React from "react"
import { StudioPage } from "@/components/studio-shell"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import {
  CleanChips,
  CleanCta,
  CleanFaq,
  CleanHero,
  CleanLinks,
  CleanList,
  CleanSection,
  CleanShowcase,
  CleanSvgShowcase,
  CleanTable,
} from "@/components/clean"
import type { CountryProfile } from "@/lib/countries-data"

const REGIONS = [
  { code: "uk", label: "United Kingdom", meta: "GBP", href: "/uk" },
  { code: "us", label: "United States", meta: "USD", href: "/us" },
  { code: "eu", label: "Europe", meta: "EUR", href: "/eu" },
  { code: "eu-dach", label: "Germany, Austria, Switzerland", meta: "CET", href: "/eu-dach" },
  { code: "eu-nordics", label: "Nordics", meta: "CET", href: "/eu-nordics" },
  { code: "eu-benelux", label: "Benelux", meta: "CET", href: "/eu-benelux" },
  { code: "uae", label: "United Arab Emirates", meta: "AED", href: "/ae" },
  { code: "au", label: "Australia", meta: "AUD", href: "/au" },
  { code: "ca", label: "Canada", meta: "CAD", href: "/ca" },
]

export default function RegionLanding({
  region,
  extraContent,
}: {
  region: CountryProfile
  extraContent?: React.ReactNode
}) {
  return (
    <StudioPage watermark={region.code.toUpperCase()} clean>
      <CleanHero art={`/${region.code === "uae" ? "ae" : region.code}`}
        label={`${region.countryName} · billed in ${region.currency}`}
        title={region.h1}
        lead={region.answerFirst}
        primary={{ href: "#get-quote", label: `Get ${region.currency.startsWith("A") ? "an" : "a"} ${region.currency} quote` }}
        secondary={{ href: "/hire-developers", label: "Hire dedicated engineers" }}
        facts={[
          { label: "Live overlap", value: region.timezoneWindow },
          { label: "Contract", value: `Written contract · invoiced in ${region.currency}` },
          { label: "Clients", value: region.localProofSlot },
        ]}
      />

      <CleanShowcase label="Day to day" title="Your delivery board, in your timezone">
        <LiveInterface kind="sprint" region={region.countryName} />
      </CleanShowcase>

      <CleanSvgShowcase
        label={`${region.countryName} Delivery Corridor`}
        title={`Live ${region.timezoneWindow.split("(")[0].trim()} engineering overlap`}
        page={`/${region.code === "uae" ? "ae" : region.code}`}
        kind="system"
        alt={`Animated global engineering corridor for ${region.countryName}`}
      />

      <CleanSection label="Why SantoGe" title={`Why ${region.countryName} teams work with us`} tone="white">
        <CleanList items={region.localBenefits.map((b) => ({ title: b.title, text: b.detail }))} />
      </CleanSection>

      <CleanSection
        label={`Pricing · ${region.currency}`}
        title="Indicative budgets"
        intro="Fixed-price milestones or a monthly dedicated team. Your quote follows a free scoping call."
        wide
      >
        <CleanTable head={["Engagement", "Typical range"]} rows={region.pricingExamples.map((p) => [p.label, p.range])} numericCols={[1]} />
      </CleanSection>

      <CleanSection label="Compliance" title="Built around local rules" tone="white">
        <CleanChips items={region.complianceFocus} />
      </CleanSection>

      {extraContent && (
        <section className="cl-sec cl-extra">
          <div className="cl-wrap space-y-16">{extraContent}</div>
        </section>
      )}

      <CleanSection label="FAQ" title={`Working with us from ${region.countryName}`} tone="white">
        <CleanFaq items={region.faqs} />
      </CleanSection>

      <CleanSection label="Other regions" title="Where else we work">
        <CleanLinks items={REGIONS.filter((r) => r.code !== region.code).map(({ href, label, meta }) => ({ href, label, meta }))} />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text={`Tell us what you need. We reply with scope, timeline and ${region.currency.startsWith("A") ? "an" : "a"} ${region.currency} price, under mutual NDA.`}
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`region_${region.code}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
