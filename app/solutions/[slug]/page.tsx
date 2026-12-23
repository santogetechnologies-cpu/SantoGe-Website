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
import { solutionsData, solutionsBySlug } from "@/lib/solutions-data"
import { nextInRing } from "@/lib/ring"

export default function SolutionDetailPage({ params }: { params: { slug: string } }) {
  const sol = solutionsBySlug[params.slug]
  if (!sol) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Solution not found" primary={{ href: "/solutions", label: "View all solutions" }} />
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="ARCHITECTURE" clean>
      <CleanHero scene="flow" seed={params.slug}
        crumbs={[{ href: "/solutions", label: "Solutions" }, { label: sol.sector }]}
        label={`${sol.sector} blueprint`}
        title={sol.h1}
        lead={sol.answerFirst}
        primary={{ href: "#get-quote", label: "Get a fixed quote" }}
        secondary={{ href: "/free-architecture-audit", label: "Free architecture audit" }}
        facts={[
          { label: "Budget", value: sol.indicativeRange },
          { label: "Timeline", value: sol.timeline },
          { label: "Governance", value: sol.complianceNote },
        ]}
      />

      <CleanShowcase label="In production" title={`What a ${midSentence(sol.sector)} platform looks like`}>
        <LiveInterface kind={interfaceForScene(sceneFor(params.slug))} />
      </CleanShowcase>

      <CleanSvgShowcase
        label="Domain Topology"
        title={`${sol.sector} architecture layers`}
        page={`/solutions/${params.slug}`}
        alt={`${sol.sector} animated system topology`}
      />

      <CleanSection label="The problem" title="Bottlenecks we remove" tone="white">
        <CleanList items={sol.painPoints} />
      </CleanSection>

      <CleanSection label="Architecture" title="What we build for you">
        <CleanList items={sol.architectureModules.map((m) => ({ title: m.title, text: m.detail }))} />
      </CleanSection>

      <CleanSection label="Technology" title="The reference stack" tone="white">
        <CleanChips items={sol.stack} />
      </CleanSection>

      <CleanSection label="FAQ" title={`${sol.sector} questions`}>
        <CleanFaq items={sol.faqs} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related reading" tone="white">
        <CleanLinks
          items={[
            ...nextInRing(solutionsData, sol.slug).map((x) => ({ href: `/solutions/${x.slug}`, label: x.h1, meta: "Solution" })),
            { href: `/services/${sol.relatedServiceSlug}`, label: "The engineering service behind this", meta: "Service" },
            { href: `/case-studies/${sol.relatedCaseSlug}`, label: "A related case study", meta: "Proof" },
            { href: "/compare", label: "Build vs buy comparisons", meta: "Compare" },
            { href: "/solutions", label: "All industry solutions", meta: "Browse" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text={`Share your ${midSentence(sol.sector)} requirements. We reply with scope, timeline and price, under mutual NDA.`}
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`solution_${sol.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
