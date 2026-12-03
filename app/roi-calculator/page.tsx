"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, TrendingUp } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg, ConversionCostRadialSvg } from "@/components/animated-visuals"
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

  return (
    <StudioPage watermark="ROI">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="max-w-4xl space-y-6 mb-12">
          <StudioEyebrow>Interactive CFO / CTO Tool</StudioEyebrow>
          <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
            Engineering &amp; AI Automation ROI Calculator.
          </h1>
          <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
            Model the transparent 12-month financial impact of pairing UK-registered contracts with our 80-person India
            engineering hub and automating repetitive operational hours.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#estimate" className="sg-pill-btn">
              Verify Exact Quote <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/cost-estimator" className="sg-pill-btn-outline">
              Estimate Build Budget
            </Link>
          </div>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-6 sg-glass p-7 sm:p-9 space-y-6">
            <span className="sg-mono text-[#e01e1e] block">01 — Your Cost &amp; Efficiency Inputs</span>

            <div className="space-y-2">
              <label htmlFor="roi-region" className="text-xs font-semibold uppercase tracking-wider text-[#333] block">
                Your Company Region
              </label>
              <select
                id="roi-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="sg-input"
              >
                {Object.entries(regionHourlyBenchmarks).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label} (~${v.onshoreRate}/hr typical onshore rate)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Engineering Squad Size</span>
                <span className="text-[#e01e1e]">{engineersCount} Engineers</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={engineersCount}
                onChange={(e) => setEngineersCount(Number(e.target.value))}
                className="w-full accent-[#e01e1e]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Target Engineering Cost Reduction (%)</span>
                <span className="text-[#e01e1e]">{savingsPercent}%</span>
              </div>
              <input
                type="range"
                min={35}
                max={65}
                step={5}
                value={savingsPercent}
                onChange={(e) => setSavingsPercent(Number(e.target.value))}
                className="w-full accent-[#e01e1e]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Weekly Manual Team Hours Automated by Software / AI</span>
                <span className="text-[#e01e1e]">{manualHoursSavedWeekly} hrs/wk</span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                step={10}
                value={manualHoursSavedWeekly}
                onChange={(e) => setManualHoursSavedWeekly(Number(e.target.value))}
                className="w-full accent-[#e01e1e]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Loaded Hourly Staff Cost ($ USD)</span>
                <span className="text-[#e01e1e]">${opsHourlyCost}/hr</span>
              </div>
              <input
                type="range"
                min={15}
                max={120}
                step={5}
                value={opsHourlyCost}
                onChange={(e) => setOpsHourlyCost(Number(e.target.value))}
                className="w-full accent-[#e01e1e]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="sg-glass p-7 sm:p-9 border-[#e01e1e]/25 space-y-5">
              <div className="flex items-center justify-between">
                <span className="sg-mono text-[#e01e1e] inline-flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> Modeled Annual Financial Impact
                </span>
                <span className="sg-tag">Formula-Driven Model</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-black/10">
                  <span className="text-xs text-[#6b6b6b] block">Est. Engineering Savings / Yr</span>
                  <strong className="text-2xl font-semibold text-[#111111]">
                    {fmt(calc.estimatedAnnualEngineeringSavings)}
                  </strong>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-black/10">
                  <span className="text-xs text-[#6b6b6b] block">Automation Reclaimed / Yr</span>
                  <strong className="text-2xl font-semibold text-[#111111]">
                    {fmt(calc.annualOpsAutomationValue)}
                  </strong>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#111111] text-white">
                <span className="text-xs uppercase font-mono tracking-wider text-white/70 block">
                  Combined Annual Operational Impact
                </span>
                <div className="text-3xl sm:text-4xl font-semibold text-[#ff6b8b] mt-1">
                  {fmt(calc.combinedAnnualImpact)} / yr
                </div>
                <p className="text-xs text-white/75 mt-1">
                  Indicative scenario based on your inputs vs {fmt(calc.onshoreAnnual)}/yr onshore baseline. Request a tailored proposal below for exact team pricing.
                </p>
              </div>
            </div>

            <MultiStepEnquiryForm
              compact
              estimateRange={`ROI Model: ${fmt(calc.combinedAnnualImpact)}/yr impact (${engineersCount} engineers)`}
              sourceLabel="roi_calculator"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-14 items-stretch">
          <div className="lg:col-span-5">
            <ConversionCostRadialSvg />
          </div>
          <div className="lg:col-span-7">
            <AnnotatedBlueprintSvg
              eyebrow="UK + India Delivery Economics"
              title="Predictable Offshore Rate Structure With Onshore Legal Protection"
              layers={[
                "Direct Full-Time Senior Pods",
                "Zero Agency Account Bloat",
                "Daily Overlap & Git Visibility",
                "UK Contract & Full IP Transfer",
              ]}
              imageSrc="/images/blog-ml-analytics.svg"
            />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
