import { midSentence } from "@/lib/text"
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
} from "@/components/clean"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"
import { nicheDetails, nicheDetailsBySlug } from "@/lib/niches-data"
import { nextInRing } from "@/lib/ring"

export default function NicheDetailPage({ params }: { params: { slug: string } }) {
  const niche = nicheDetailsBySlug[params.slug]
  if (!niche) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Niche solution not found" primary={{ href: "/niches", label: "Explore all niches" }} />
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="SPECIALIST" clean>
      <CleanHero scene="constellation" seed={params.slug}
        crumbs={[{ href: "/niches", label: "Specialist niches" }, { label: niche.nicheTag }]}
        label={niche.nicheTag}
        title={niche.h1}
        lead={niche.answerFirst}
        primary={{ href: "#get-quote", label: "Get a fixed quote" }}
        secondary={{ href: "/free-architecture-audit", label: "Free architecture audit" }}
        facts={[
          { label: "Investment", value: niche.indicativeBudget },
          { label: "Rollout", value: niche.timeline },
          { label: "Contract", value: "Mutual NDA · 100% IP to you" },
        ]}
      />

      <CleanShowcase label="In production" title="Specialist software, shipped to production">
        <LiveInterface kind={interfaceForScene(sceneFor(params.slug))} />
      </CleanShowcase>

      <CleanSvgShowcase
        label="Specialist Architecture"
        title={`How we deliver ${midSentence(niche.nicheTag)} safely`}
        page={`/niches/${params.slug}`}
        alt={`${niche.nicheTag} animated delivery blueprint`}
      />

      <CleanSection label="Why teams call us" title="The problems that can't wait" tone="white">
        <CleanList items={niche.urgentProblems} />
      </CleanSection>

      <CleanSection label="Delivery plan" title="How we deliver it safely">
        <CleanList items={niche.architecturePlan.map((p) => ({ title: p.step, text: p.detail }))} />
      </CleanSection>

      <CleanSection label="Technology" title="The verified stack" tone="white">
        <CleanChips items={niche.stack} />
      </CleanSection>

      <CleanSection label="FAQ" title={`${niche.nicheTag} questions`}>
        <CleanFaq items={niche.faqs} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related" tone="white">
        <CleanLinks
          items={[
            ...nextInRing(nicheDetails, niche.slug).map((x) => ({ href: `/niches/${x.slug}`, label: x.h1, meta: "Niche" })),
            { href: `/services/${niche.relatedServiceSlug}`, label: "The core engineering service", meta: "Service" },
            { href: "/rfp-scope-generator", label: "Generate an RFP brief", meta: "Tool" },
            { href: "/niches", label: "All specialist niches", meta: "Browse" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text="Tell us what you need. We reply with scope, timeline and price, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`niche_${niche.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
