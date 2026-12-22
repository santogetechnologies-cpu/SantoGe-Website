import { StudioPage } from "@/components/studio-shell"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanLinks, CleanList, CleanSection, CleanSvgShowcase, CleanTable } from "@/components/clean"

const INDEX_ROWS = [
  {
    region: "United States (USD)",
    href: "/us/cost-to-build-ai-saas-mvp",
    onshoreSrRate: "$145 – $210 / hr ($14.5k–$21k/mo)",
    santogeSrRate: "$3,200 – $4,600 / mo",
    mvpCost: "$14,000 – $38,000 USD",
    erpCost: "$28,000 – $88,000 USD",
    barPct: 98,
  },
  {
    region: "United Kingdom (GBP)",
    href: "/uk/cost-to-build-ai-saas-mvp",
    onshoreSrRate: "£75 – £115 / hr (£7.6k–£12k/mo)",
    santogeSrRate: "£2,550 – £3,650 / mo",
    mvpCost: "£11,000 – £30,000",
    erpCost: "£22,000 – £70,000",
    barPct: 76,
  },
  {
    region: "UAE / Dubai (AED)",
    href: "/ae/ecommerce-website-development-cost-dubai",
    onshoreSrRate: "AED 420 – 650 / hr (AED 24k–40k/mo)",
    santogeSrRate: "AED 11,800 – 16,900 / mo",
    mvpCost: "AED 51,000 – 140,000",
    erpCost: "AED 102,000 – 325,000",
    barPct: 72,
  },
  {
    region: "Canada (CAD)",
    href: "/ca/custom-erp-development-cost-toronto",
    onshoreSrRate: "CA$135 – CA$195 / hr (CA$13.5k–20k/mo)",
    santogeSrRate: "CA$4,400 – CA$6,350 / mo",
    mvpCost: "CA$19,500 – CA$52,500",
    erpCost: "CA$38,500 – CA$121,500",
    barPct: 84,
  },
  {
    region: "Australia (AUD)",
    href: "/au/cost-to-build-ai-saas-mvp",
    onshoreSrRate: "A$145 – A$215 / hr (A$14.2k–21.8k/mo)",
    santogeSrRate: "A$4,900 – A$7,100 / mo",
    mvpCost: "A$21,500 – A$58,500",
    erpCost: "A$43,000 – A$135,500",
    barPct: 86,
  },
]

const REPORT = "/reports/global-it-outsourcing-cost-index-2026"

export default function GlobalCostIndexReportPage() {
  return (
    <StudioPage watermark="2026 INDEX" clean>
      <CleanHero
        art={REPORT}
        label="Annual research · 2026"
        title="Global software development cost index."
        soft="Five markets, one table."
        lead="Senior engineering rates, MVP budgets and ERP budgets in the USA, UK, UAE, Canada and Australia, compared with a dedicated team in our 80-person India delivery centre."
        primary={{ href: "#build-price-calculator", label: "Calculate your project cost" }}
        secondary={{ href: "/compare", label: "Agency comparisons" }}
        facts={[
          { label: "Total cost", value: "50–72% lower than domestic agency retainers" },
          { label: "Private AI and RAG", value: "4–8 weeks to production" },
          { label: "Custom ERP payback", value: "12–18 months, with no seat fees" },
        ]}
      />

      <CleanSection label="Relative cost" title="Senior full-stack engineer, onshore vs SantoGe" wide>
        <dl className="cl-bars">
          {INDEX_ROWS.map((r) => (
            <div key={r.region}>
              <dt>{r.region}</dt>
              <dd>
                <span className="cl-bar" style={{ width: `${r.barPct}%` }} />
                <span className="cl-bar-note">Onshore {r.onshoreSrRate}</span>
                <span className="cl-bar cl-bar--red" style={{ width: `${Math.round(r.barPct * 0.34)}%` }} />
                <span className="cl-bar-note">SantoGe {r.santogeSrRate}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="cl-note">Bars show relative onshore cost by market and are indicative.</p>
      </CleanSection>

      <CleanSection label="Local currency" title="Cost breakdown by country" tone="white" wide>
        <CleanTable
          head={["Region", "Onshore senior rate", "SantoGe senior", "AI / SaaS MVP", "Custom ERP"]}
          rows={INDEX_ROWS.map((r) => [r.region, r.onshoreSrRate, r.santogeSrRate, r.mvpCost, r.erpCost])}
          numericCols={[2, 3, 4]}
          note="Indicative 2026 ranges."
        />
      </CleanSection>

      <CleanSvgShowcase
        label="How the model works"
        title="One permanent team, five markets"
        page={REPORT}
        kind="system"
        alt="Illustration of the cost data behind the index"
      />

      <CleanSection label="Takeaways" title="What buyers should know">
        <CleanList
          items={[
            { title: "Contract", text: "A written contract with mutual NDA and IP assignment protects your code whichever market you buy from." },
            { title: "Continuity", text: "A permanent bench of 80+ engineers removes the risk of a solo freelancer disappearing, and keeps QA and DevOps in one team." },
            { title: "Data residency", text: "Hosting can stay in your region: us-east-1, eu-west-2 (London), me-central-1 (UAE), ca-central-1 or ap-southeast-2." },
            { title: "Start small", text: "A 48-hour technical audit first stops you spending budget on the wrong architecture." },
          ]}
        />
      </CleanSection>

      <CleanSection label="Cost guides" title="Go deeper by country" tone="white">
        <CleanLinks items={INDEX_ROWS.map((r) => ({ href: r.href, label: r.region, meta: "Cost guide" }))} />
      </CleanSection>

      <section className="cl-sec cl-extra">
        <div className="cl-wrap">
          <GlobalCostCalculatorWidget contextLabel="2026 Global Software Project" />
        </div>
      </section>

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
            <MultiStepEnquiryForm formId="report_global_index" sourceLabel="report_global_cost_index_2026" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
