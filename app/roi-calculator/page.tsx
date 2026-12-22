"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import { CleanHero, CleanSvgShowcase } from "@/components/clean"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const regionHourlyBenchmarks: Record<string, { label: string; currency: string; onshoreRate: number }> = {
  us: { label: "United States (USD)", currency: "USD $", onshoreRate: 150 },
  uk: { label: "United Kingdom (GBP eq. USD)", currency: "USD $", onshoreRate: 135 },
  au: { label: "Australia (USD eq.)", currency: "USD $", onshoreRate: 130 },
  ca: { label: "Canada (USD eq.)", currency: "USD $", onshoreRate: 125 },
  eu: { label: "Europe (USD eq.)", currency: "USD $", onshoreRate: 125 },
  uae: { label: "UAE (USD eq.)", currency: "USD $", onshoreRate: 120 },
}

export default function RoiCalculatorPage() {
  const [region, setRegion] = useState("uk")
  const [engineersCount, setEngineersCount] = useState(3)
  const [savingsPercent, setSavingsPercent] = useState(50)
  const [manualHoursSavedWeekly, setManualHoursSavedWeekly] = useState(40)
  const [opsHourlyCost, setOpsHourlyCost] = useState(35)

  const calc = useMemo(() => {
    const bench = regionHourlyBenchmarks[region] || regionHourlyBenchmarks.uk
    const onshoreAnnual = engineersCount * bench.onshoreRate * 160 * 12
    const estimatedAnnualEngineeringSavings = Math.round(onshoreAnnual * (savingsPercent / 100))
    const annualOpsAutomationValue = Math.round(manualHoursSavedWeekly * 52 * opsHourlyCost)
    const combinedAnnualImpact = estimatedAnnualEngineeringSavings + annualOpsAutomationValue
    return {
      onshoreAnnual,
      estimatedAnnualEngineeringSavings,
      annualOpsAutomationValue,
      combinedAnnualImpact,
    }
  }, [region, engineersCount, savingsPercent, manualHoursSavedWeekly, opsHourlyCost])

  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`

  const sliders = [
    { id: "eng", label: "Engineers on the team", value: engineersCount, set: setEngineersCount, min: 1, max: 12, step: 1, show: `${engineersCount}` },
    { id: "save", label: "Target engineering cost reduction", value: savingsPercent, set: setSavingsPercent, min: 35, max: 65, step: 5, show: `${savingsPercent}%` },
    { id: "hrs", label: "Manual hours automated each week", value: manualHoursSavedWeekly, set: setManualHoursSavedWeekly, min: 0, max: 200, step: 10, show: `${manualHoursSavedWeekly} h` },
    { id: "rate", label: "Loaded hourly staff cost (USD)", value: opsHourlyCost, set: setOpsHourlyCost, min: 15, max: 120, step: 5, show: `$${opsHourlyCost}` },
  ]

  return (
    <StudioPage watermark="ROI" clean>
      <CleanHero scene="gauge" seed={"roi"}
        label="ROI calculator"
        title="Model your 12-month return."
        soft="Engineering and automation."
        lead="See the financial impact of a dedicated team from our 80-person engineering centre, plus the hours your operations team gets back from automation."
      />

      <CleanSvgShowcase label="Where the return comes from" title="Fewer manual hours, lower build cost" page="/roi-calculator" alt="Illustration: fewer manual hours, lower build cost" />

      <section className="cl-sec" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-calc">
            <div className="cl-calc-steps">
              <fieldset>
                <legend className="cl-label">Your region</legend>
                <select value={region} onChange={(e) => setRegion(e.target.value)} className="cl-select" aria-label="Your region">
                  {Object.entries(regionHourlyBenchmarks).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label} · about ${v.onshoreRate}/hr onshore
                    </option>
                  ))}
                </select>
              </fieldset>
              {sliders.map((sl) => (
                <div key={sl.id} className="cl-range">
                  <label htmlFor={`roi-${sl.id}`}>
                    <span>{sl.label}</span>
                    <strong>{sl.show}</strong>
                  </label>
                  <input
                    id={`roi-${sl.id}`}
                    type="range"
                    min={sl.min}
                    max={sl.max}
                    step={sl.step}
                    value={sl.value}
                    onChange={(e) => sl.set(Number(e.target.value))}
                  />
                </div>
              ))}
            </div>

            <aside className="cl-calc-out" aria-live="polite">
              <span className="cl-label">Modelled annual impact</span>
              <div className="cl-calc-figure">{fmt(calc.combinedAnnualImpact)}</div>
              <div className="cl-calc-sub">per year</div>
              <dl className="cl-calc-rows">
                <div>
                  <dt>Engineering savings</dt>
                  <dd>{fmt(calc.estimatedAnnualEngineeringSavings)}</dd>
                </div>
                <div>
                  <dt>Hours reclaimed by automation</dt>
                  <dd>{fmt(calc.annualOpsAutomationValue)}</dd>
                </div>
                <div>
                  <dt>Onshore baseline</dt>
                  <dd>{fmt(calc.onshoreAnnual)}</dd>
                </div>
              </dl>
              <p>An indicative scenario based on your inputs. Ask us for exact team pricing.</p>
              <a href="#get-quote" className="cl-btn">
                Get exact pricing
              </a>
              <Link href="/cost-estimator" className="cl-calc-link">
                Estimate a build budget instead →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section id="get-quote" className="cl-sec cl-sec--white scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-head max-w-3xl mb-10">
            <span className="cl-label">Next step</span>
            <h2 className="cl-title">Turn the model into a proposal</h2>
          </div>
          <div className="cl-form-inner" style={{ marginLeft: 0 }}>
            <MultiStepEnquiryForm
              estimateRange={`ROI Model: ${fmt(calc.combinedAnnualImpact)}/yr impact (${engineersCount} engineers)`}
              sourceLabel="roi_calculator"
            />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
