import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCompare, CleanCta, CleanFaq, CleanHero, CleanLinks, CleanSection, CleanSvgShowcase, CleanTable } from "@/components/clean"
import { compareBySlug } from "@/lib/compare-data"

export default function CompareDetailPage({ params }: { params: { slug: string } }) {
  const item = compareBySlug[params.slug]
  if (!item) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Comparison not found" primary={{ href: "/compare", label: "View comparisons" }} />
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="COMPARE" clean>
      <CleanHero scene="versus" seed={params.slug}
        crumbs={[{ href: "/compare", label: "Comparisons" }, { label: `${item.optionA} vs ${item.optionB}` }]}
        label="Buyer comparison"
        title={item.h1}
        lead={item.answerFirst}
        primary={{ href: "#get-quote", label: "Get a recommendation" }}
        secondary={{ href: item.recommendedHref, label: item.recommendedLabel }}
      />

      <CleanSvgShowcase
        label="TCO & Risk Model"
        title={`Visualizing ${item.optionA} vs ${item.optionB}`}
        src={
          params.slug.includes("rag") || params.slug.includes("ai")
            ? "/images/svg-ai-neural-engine.svg"
            : params.slug.includes("cloud") || params.slug.includes("aws")
              ? "/images/svg-cloud-finops.svg"
              : "/images/industry-finance.svg"
        }
        alt={`${item.optionA} vs ${item.optionB} animated comparison`}
      />

      <CleanSection label="Side by side" title={`${item.optionA} vs ${item.optionB}`} tone="white" wide>
        <CleanTable head={["Criterion", item.optionA, item.optionB]} rows={item.rows.map((r) => [r.metric, r.valA, r.valB])} />
      </CleanSection>

      <CleanSection label="Decision guide" title="Which one fits you" wide>
        <CleanCompare
          beforeTitle={`Choose ${item.optionB} when`}
          before={item.chooseBWhen}
          afterTitle={`Choose ${item.optionA} when`}
          after={item.chooseAWhen}
        />
      </CleanSection>

      <CleanSection label="FAQ" title="Common questions" tone="white">
        <CleanFaq items={item.faqs} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related">
        <CleanLinks
          items={[
            { href: item.recommendedHref, label: item.recommendedLabel, meta: "Next" },
            { href: "/compare", label: "All comparisons", meta: "Browse" },
            { href: "/pricing", label: "Pricing and engagement models", meta: "Pricing" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Not sure which way to go?"
        text="Share your situation. We send an honest recommendation, even when the answer is not us."
        primary={{ href: "#get-quote", label: "Ask for a recommendation" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`compare_${item.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
