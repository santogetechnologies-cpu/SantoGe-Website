"use client"

import { useState } from "react"
import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import { CleanHero, CleanSvgShowcase } from "@/components/clean"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const questions = [
  {
    id: "goal",
    prompt: "1. What is your primary objective over the next 90 days?",
    options: [
      { label: "Launch a new B2B web app or SaaS MVP quickly", track: "SaaS & MVP Development", service: "Custom Software" },
      { label: "Add AI agents, private RAG search or automation", track: "AI Integration & RAG Pilot", service: "AI Solution" },
      { label: "Replace spreadsheets / aging ERP operations", track: "Custom ERP Development", service: "ERP Development" },
      { label: "Add vetted engineers directly to an existing team", track: "Dedicated Engineering Pod", service: "Hire Developers" },
    ],
  },
  {
    id: "constraint",
    prompt: "2. What is your biggest risk or constraint right now?",
    options: [
      { label: "Strict GDPR / HIPAA / SOC 2 data residency compliance", note: "Requires regional VPC isolation & RLS tests" },
      { label: "Controlling total budget without sacrificing code quality", note: "Benefits from 40–60% UK+India cost model" },
      { label: "Missing technical specs / unclear roadmap", note: "Benefits from Week 1 Discovery & BA blueprint" },
      { label: "Need fast weekly progress without hiring overhead", note: "Ideal for an 80-person permanent pod" },
    ],
  },
  {
    id: "region",
    prompt: "3. Which timezone window must engineering align to?",
    options: [
      { label: "UK / Europe CET (GMT / CET)" },
      { label: "USA / Canada (EST / PST)" },
      { label: "UAE / Middle East (GST)" },
      { label: "Australia / APAC (AEST)" },
    ],
  },
]

export default function ProjectReadinessQuizPage() {
  const [answers, setAnswers] = useState<Record<string, number>>({ goal: 0, constraint: 0, region: 0 })

  const selectedGoal = questions[0].options[answers.goal] || questions[0].options[0]
  const selectedConstraint = questions[1].options[answers.constraint] || questions[1].options[0]
  const selectedRegion = questions[2].options[answers.region] || questions[2].options[0]

  const matchedModel =
    selectedGoal.service === "Hire Developers"
      ? "Dedicated Monthly Engineering Pod"
      : selectedGoal.service === "AI Solution"
      ? "4–8 Week Production AI Pilot + Evals"
      : "Fixed-Scope Phase 1 Discovery + Agile Sprints"

  return (
    <StudioPage watermark="READINESS" clean>
      <CleanHero scene="checklist"
        label="Readiness check"
        title="Is your project ready to build?"
        soft="Three questions, two minutes."
        lead="Answer three questions to match your goals, risks and timezone to the safest way to deliver, then ask for a scoped proposal under NDA."
      />

      <CleanSvgShowcase label="What you walk away with" title="A plan matched to your answers" page="/project-readiness-quiz" alt="Illustration: a plan matched to your answers" />

      <section className="cl-sec" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-calc">
            <div className="cl-calc-steps">
              {questions.map((q, qi) => (
                <fieldset key={q.id}>
                  <legend className="cl-label">
                    {String(qi + 1).padStart(2, "0")} · {q.prompt}
                  </legend>
                  <div className="cl-opts">
                    {q.options.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        className="cl-opt"
                        aria-pressed={answers[q.id] === idx}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>

            <aside className="cl-calc-out" aria-live="polite">
              <span className="cl-label">Recommended fit</span>
              <div className="cl-calc-figure" style={{ fontSize: "clamp(28px, 2.8vw, 38px)" }}>
                {selectedGoal.track}
              </div>
              <dl className="cl-calc-rows">
                <div>
                  <dt>Delivery model</dt>
                  <dd>{matchedModel}</dd>
                </div>
                <div>
                  <dt>Key safeguard</dt>
                  <dd>{selectedConstraint.note}</dd>
                </div>
                <div>
                  <dt>Live overlap</dt>
                  <dd>{selectedRegion.label}</dd>
                </div>
              </dl>
              <a href="#get-quote" className="cl-btn">
                Get a scoped proposal
              </a>
              <Link href="/pricing" className="cl-calc-link">
                See pricing models →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section id="get-quote" className="cl-sec cl-sec--white scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner" style={{ marginLeft: 0 }}>
            <MultiStepEnquiryForm
              defaultService={selectedGoal.service}
              estimateRange={`Quiz Match: ${selectedGoal.track} | ${matchedModel} | ${selectedRegion.label}`}
              sourceLabel="project_readiness_quiz"
            />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
