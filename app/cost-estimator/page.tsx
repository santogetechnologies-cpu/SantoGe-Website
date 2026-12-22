"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import { CleanHero, CleanSvgShowcase } from "@/components/clean"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { trackConversionEvent } from "@/lib/analytics"

const projectTypes = [
  { id: "Custom Software", label: "Custom Software / SaaS", baseMin: 18, baseMax: 35, weeks: [8, 16] },
  { id: "AI Solution", label: "AI Agent / RAG / ML System", baseMin: 14, baseMax: 30, weeks: [6, 12] },
  { id: "ERP Development", label: "Custom ERP Development", baseMin: 30, baseMax: 65, weeks: [14, 26] },
  { id: "Web or Mobile App", label: "Web & Mobile Application", baseMin: 15, baseMax: 32, weeks: [8, 14] },
  { id: "Hire Developers", label: "Dedicated Engineering Pod", baseMin: 10, baseMax: 24, weeks: [2, 4] },
]

const platformOptions = [
  { id: "Web Portal", addMin: 4, addMax: 8 },
  { id: "iOS App", addMin: 6, addMax: 12 },
  { id: "Android App", addMin: 6, addMax: 12 },
  { id: "Executive BI Dashboard", addMin: 4, addMax: 9 },
]

const featureOptions = [
  { id: "AI Copilot / RAG Knowledge Search", addMin: 6, addMax: 12 },
  { id: "ERP / CRM / Legacy API Integration", addMin: 4, addMax: 10 },
  { id: "Role-Based Access & SSO / SOC2 Hardening", addMin: 3, addMax: 7 },
  { id: "Stripe / Multi-Currency Billing", addMin: 3, addMax: 6 },
  { id: "Automated QA & CI/CD Cloud Pipeline", addMin: 3, addMax: 6 },
]

const complexities = [
  { id: "MVP / Launch", mult: 0.85, desc: "Core high-ROI features to validate users quickly" },
  { id: "Growth / Production", mult: 1.0, desc: "Multi-role scale, integrations & automated testing" },
  { id: "Enterprise / Regulated", mult: 1.45, desc: "High concurrency, strict audit trails & compliance" },
]

export default function CostEstimatorPage() {
  const [selectedType, setSelectedType] = useState(projectTypes[0].id)
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["Web Portal"])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["Automated QA & CI/CD Cloud Pipeline"])
  const [complexity, setComplexity] = useState(complexities[1].id)

  const toggleItem = (list: string[], setter: (v: string[]) => void, id: string) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
    trackConversionEvent("cost_estimate", { selection: id })
  }

  const calculation = useMemo(() => {
    const base = projectTypes.find((p) => p.id === selectedType) || projectTypes[0]
    const mult = (complexities.find((c) => c.id === complexity) || complexities[1]).mult
    const pAddMin = platformOptions
      .filter((p) => selectedPlatforms.includes(p.id))
      .reduce((acc, p) => acc + p.addMin, 0)
    const pAddMax = platformOptions
      .filter((p) => selectedPlatforms.includes(p.id))
      .reduce((acc, p) => acc + p.addMax, 0)
    const fAddMin = featureOptions
      .filter((f) => selectedFeatures.includes(f.id))
      .reduce((acc, f) => acc + f.addMin, 0)
    const fAddMax = featureOptions
      .filter((f) => selectedFeatures.includes(f.id))
      .reduce((acc, f) => acc + f.addMax, 0)

    const minUsd = Math.round((base.baseMin + pAddMin + fAddMin) * mult)
    const maxUsd = Math.round((base.baseMax + pAddMax + fAddMax) * mult)
    const minWeeks = Math.max(2, Math.round(base.weeks[0] * mult))
    const maxWeeks = Math.max(minWeeks + 2, Math.round(base.weeks[1] * mult))

    return {
      rangeLabel: `$${minUsd}k – $${maxUsd}k USD (indicative)`,
      timelineLabel: `${minWeeks} – ${maxWeeks} weeks`,
    }
  }, [selectedType, selectedPlatforms, selectedFeatures, complexity])

  return (
    <StudioPage watermark="ESTIMATOR" clean>
      <CleanHero scene="gauge"
        label="Cost estimator"
        title="Estimate your build in 60 seconds."
        soft="Then get the real number."
        lead="Pick your scope below for an indicative budget and timeline. For an itemised breakdown, send the estimate to us and we reply under NDA."
      />

      <CleanSvgShowcase label="How a budget comes together" title="Scope, milestones, fixed price" page="/cost-estimator" alt="Illustration: scope, milestones, fixed price" />

      <section className="cl-sec" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-calc">
            <div className="cl-calc-steps">
              <fieldset>
                <legend className="cl-label">01 · Project type</legend>
                <div className="cl-opts cl-opts--2">
                  {projectTypes.map((item) => (
                    <button key={item.id} type="button" className="cl-opt" aria-pressed={selectedType === item.id} onClick={() => setSelectedType(item.id)}>
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="cl-label">02 · Platforms</legend>
                <div className="cl-opts cl-opts--2">
                  {platformOptions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="cl-opt"
                      aria-pressed={selectedPlatforms.includes(item.id)}
                      onClick={() => toggleItem(selectedPlatforms, setSelectedPlatforms, item.id)}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="cl-label">03 · Capabilities and security</legend>
                <div className="cl-opts">
                  {featureOptions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="cl-opt"
                      aria-pressed={selectedFeatures.includes(item.id)}
                      onClick={() => toggleItem(selectedFeatures, setSelectedFeatures, item.id)}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="cl-label">04 · Scale and complexity</legend>
                <div className="cl-opts cl-opts--3">
                  {complexities.map((c) => (
                    <button key={c.id} type="button" className="cl-opt" aria-pressed={complexity === c.id} onClick={() => setComplexity(c.id)}>
                      {c.id}
                      <small>{c.desc}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <aside className="cl-calc-out" aria-live="polite">
              <span className="cl-label">Indicative estimate</span>
              <div className="cl-calc-figure">{calculation.rangeLabel.replace(" (indicative)", "")}</div>
              <div className="cl-calc-sub">{calculation.timelineLabel} to deliver</div>
              <p>Includes UI/UX wireframes, automated QA, CI/CD setup and sprint demos. 100% of the IP is yours.</p>
              <a href="#get-quote" className="cl-btn">
                Get the itemised breakdown
              </a>
              <Link href="/pricing" className="cl-calc-link">
                Fixed price vs dedicated team →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section id="get-quote" className="cl-sec cl-sec--white scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-head max-w-3xl mb-10">
            <span className="cl-label">Next step</span>
            <h2 className="cl-title">Send us this estimate</h2>
            <p className="cl-intro">We reply with an itemised scope, timeline and fixed price, under mutual NDA.</p>
          </div>
          <div className="cl-form-inner" style={{ marginLeft: 0 }}>
            <MultiStepEnquiryForm
              defaultService={selectedType}
              estimateRange={`${calculation.rangeLabel} | ${calculation.timelineLabel}`}
              sourceLabel="cost_estimator"
            />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
