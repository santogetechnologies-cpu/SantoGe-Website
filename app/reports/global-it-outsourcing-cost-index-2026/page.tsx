import Link from "next/link"
import { ArrowRight, BarChart3, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { AnnotatedBlueprintSvg, ConversionCostRadialSvg } from "@/components/animated-visuals"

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
    mvpCost: "£11,000 – £30,000 GBP",
    erpCost: "£22,000 – £70,000 GBP",
    barPct: 76,
  },
  {
    region: "UAE / Dubai (AED)",
    href: "/ae/ecommerce-website-development-cost-dubai",
    onshoreSrRate: "AED 420 – 650 / hr (AED 24k–40k/mo)",
    santogeSrRate: "AED 11,800 – 16,900 / mo",
    mvpCost: "AED 51,000 – 140,000 AED",
    erpCost: "AED 102,000 – 325,000 AED",
    barPct: 72,
  },
  {
    region: "Canada (CAD)",
    href: "/ca/custom-erp-development-cost-toronto",
    onshoreSrRate: "CA$135 – CA$195 / hr (CA$13.5k–20k/mo)",
    santogeSrRate: "CA$4,400 – CA$6,350 / mo",
    mvpCost: "CA$19,500 – CA$52,500 CAD",
    erpCost: "CA$38,500 – CA$121,500 CAD",
    barPct: 84,
  },
  {
    region: "Australia (AUD)",
    href: "/au/cost-to-build-ai-saas-mvp",
    onshoreSrRate: "A$145 – A$215 / hr (A$14.2k–21.8k/mo)",
    santogeSrRate: "A$4,900 – A$7,100 / mo",
    mvpCost: "A$21,500 – A$58,500 AUD",
    erpCost: "A$43,000 – A$135,500 AUD",
    barPct: 86,
  },
]

export default function GlobalCostIndexReportPage() {
  return (
    <StudioPage watermark="2026 INDEX">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 space-y-14">
        <div className="max-w-4xl space-y-5">
          <StudioEyebrow>Proprietary Annual Research · 2026 Benchmark</StudioEyebrow>
          <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.04] tracking-tight">
            2026 Global IT Outsourcing &amp; Software Development Cost Index
          </h1>
          <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
            A structured pricing comparison across <strong>USA (USD)</strong>, <strong>United Kingdom (GBP)</strong>,{" "}
            <strong>UAE (AED)</strong>, <strong>Canada (CAD)</strong>, and <strong>Australia (AUD)</strong> vs. UK-governed
            80-person dedicated India engineering squads.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#build-price-calculator" className="sg-pill-btn">
              Calculate Custom Project Cost <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/compare" className="sg-pill-btn-outline">
              Agency Comparisons
            </Link>
          </div>
        </div>

        {/* Summary Citation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="sg-glass p-6 space-y-2">
            <span className="sg-mono text-[#e01e1e]">Finding #1 · Total Cost Arbitrage</span>
            <strong className="block text-2xl font-semibold">50% – 72% Lower Burn</strong>
            <p className="text-xs text-[#4a4a4a] leading-relaxed">
              Companies combining UK/US legal contracts with permanent Indian engineering pods launch Phase 1 SaaS &amp; ERP builds at less than half domestic agency retainers.
            </p>
          </div>
          <div className="sg-glass p-6 space-y-2">
            <span className="sg-mono text-[#e01e1e]">Finding #2 · AI RAG Implementation</span>
            <strong className="block text-2xl font-semibold">4–8 Weeks Time-to-Prod</strong>
            <p className="text-xs text-[#4a4a4a] leading-relaxed">
              Private zero-retention VPC AI workflows (pgvector + MCP tool servers) represent the fastest-growing B2B engineering category across US, UK &amp; UAE buyers in 2026.
            </p>
          </div>
          <div className="sg-glass p-6 space-y-2">
            <span className="sg-mono text-[#e01e1e]">Finding #3 · Ownership Economics</span>
            <strong className="block text-2xl font-semibold">100% Zero Seat Fees</strong>
            <p className="text-xs text-[#4a4a4a] leading-relaxed">
              Mid-market operators migrating off per-seat SaaS ERPs and legacy Excel monoliths recoup custom build investment inside 12–18 months.
            </p>
          </div>
        </div>

        {/* HTML Visual Chart */}
        <section className="sg-glass p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 sg-mono text-[#e01e1e]">
            <BarChart3 className="w-4 h-4" /> Visual Comparison: Relative Onshore Software Cost Burden (2026)
          </div>
          <h2 className="text-2xl font-semibold">Monthly Senior Full-Stack Engineering Cost Index (Onshore vs SantoGe Pod)</h2>
          <div className="space-y-4">
            {INDEX_ROWS.map((r) => (
              <div key={r.region} className="space-y-1.5">
                <div className="flex flex-wrap justify-between text-xs sm:text-sm font-medium">
                  <span>{r.region}</span>
                  <span className="font-mono text-[#4a4a4a]">
                    Onshore: {r.onshoreSrRate} <strong className="text-[#e01e1e] ml-2">SantoGe: {r.santogeSrRate}</strong>
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-black/5 overflow-hidden flex">
                  <div className="h-full bg-black/25 rounded-full" style={{ width: `${r.barPct}%` }} />
                </div>
                <div className="w-full h-2.5 rounded-full bg-black/5 overflow-hidden flex">
                  <div className="h-full bg-[#e01e1e] rounded-full" style={{ width: `${Math.round(r.barPct * 0.34)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Full Multi-Currency Table */}
        <section className="sg-glass p-7 sm:p-10 space-y-5">
          <StudioEyebrow>2026 Local Currency Matrix</StudioEyebrow>
          <h2 className="text-2xl font-semibold">Itemized Country Cost Breakdown (USD, GBP, AED, CAD, AUD)</h2>
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white/85">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-black/10 bg-[#111111]/[0.03] text-[11px] font-mono uppercase tracking-wider text-[#6b6b6b]">
                  <th className="py-3 px-4">Region / Currency</th>
                  <th className="py-3 px-4">Onshore Senior Rate</th>
                  <th className="py-3 px-4">SantoGe Dedicated Pod</th>
                  <th className="py-3 px-4">AI / SaaS MVP Range</th>
                  <th className="py-3 px-4">Custom ERP Range</th>
                  <th className="py-3 px-4">Explore Country Hub</th>
                </tr>
              </thead>
              <tbody>
                {INDEX_ROWS.map((r) => (
                  <tr key={r.region} className="border-b border-black/10 last:border-b-0 hover:bg-black/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-semibold whitespace-nowrap">{r.region}</td>
                    <td className="py-3.5 px-4 text-[#4a4a4a]">{r.onshoreSrRate}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-[#e01e1e] whitespace-nowrap">{r.santogeSrRate}</td>
                    <td className="py-3.5 px-4 font-mono whitespace-nowrap">{r.mvpCost}</td>
                    <td className="py-3.5 px-4 font-mono whitespace-nowrap">{r.erpCost}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <Link href={r.href} className="text-xs font-mono text-[#e01e1e] hover:underline">
                        View cost guide →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key GEO Takeaways */}
        <section className="sg-glass p-7 sm:p-10 space-y-4">
          <StudioEyebrow>Key Procurement Takeaways</StudioEyebrow>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#3a3a3a]">
            {[
              "A written contract with mutual NDA and IP assignment gives US, UK, UAE, Canadian, and Australian firms enforceable NDA and clean IP assignment.",
              "Permanent 80+ engineer benches eliminate solo freelancer abandonment risk and keep automated QA + DevOps inside one team.",
              "Deploying inside AWS us-east-1, eu-west-2 (London), me-central-1 (UAE), ca-central-1, or ap-southeast-2 satisfies strict local privacy laws.",
              "Starting with a 48-hour Technical Audit prevents spending budget on the wrong architecture.",
            ].map((pt) => (
              <div key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </section>

        <ConversionCostRadialSvg currencyCode="2026 INDEX" savingsLabel="50–72% Capital Efficiency Across Pods" />

        <AnnotatedBlueprintSvg
          eyebrow="Global Governance & Delivery Architecture"
          title="How Owner-Led Governance Pairs With 80+ Permanent India Specialists"
          layers={[
            "UK MSA & Direct IP Ownership",
            "Daily US / UK / EU / AU / UAE Overlap",
            "Zero Broker or Freelancer Fees",
            "Automated Playwright & CI/CD",
          ]}
          imageSrc="/images/blog-business-analytics.svg"
        />

        <TrustStrip />

        <GlobalCostCalculatorWidget contextLabel="2026 Global Software Project" />

        <MultiStepEnquiryForm formId="report_global_index" sourceLabel="report_global_cost_index_2026" />
      </div>
    </StudioPage>
  )
}
