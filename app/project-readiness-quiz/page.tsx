"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg, SprintRoadmapSvg } from "@/components/animated-visuals"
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
    <StudioPage watermark="READINESS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="max-w-4xl space-y-6 mb-12">
          <StudioEyebrow>Interactive Diagnostic Tool</StudioEyebrow>
          <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
            2-Minute Software &amp; AI Delivery Readiness Assessment.
          </h1>
          <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
            Answer 3 focused engineering questions to match your risk profile, timezone, and goals to the safest
            delivery architecture — then request a custom scoped proposal under NDA.
          </p>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-6 sg-glass p-7 sm:p-9 space-y-7">
            {questions.map((q) => (
              <div key={q.id} className="space-y-3">
                <span className="text-sm font-semibold text-[#111111] block">{q.prompt}</span>
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, idx) => {
                    const active = answers[q.id] === idx
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center gap-2.5 cursor-pointer transition-colors ${
                          active ? "bg-[#e01e1e]/10 border-[#e01e1e] text-[#111111]" : "bg-white border-black/10 hover:border-[#e01e1e]/40"
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${active ? "text-[#e01e1e]" : "text-black/20"}`} />
                        <span>{opt.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="sg-glass p-7 border-[#e01e1e]/25 space-y-4">
              <div className="flex items-center justify-between">
                <span className="sg-mono text-[#e01e1e] inline-flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4" /> Recommended Architecture Fit
                </span>
                <span className="sg-tag">UK + 80 India Hub</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#111111]">{selectedGoal.track}</h2>
              <div className="space-y-2 text-sm text-[#3a3a3a]">
                <p>
                  <strong>Delivery Model:</strong> {matchedModel}
                </p>
                <p>
                  <strong>Primary Safeguard:</strong> {selectedConstraint.note}
                </p>
                <p>
                  <strong>Standup Overlap Window:</strong> {selectedRegion.label}
                </p>
              </div>
              <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e01e1e]">
                Inspect Pricing Models <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <MultiStepEnquiryForm
              compact
              defaultService={selectedGoal.service}
              estimateRange={`Quiz Match: ${selectedGoal.track} | ${matchedModel} | ${selectedRegion.label}`}
              sourceLabel="project_readiness_quiz"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-14 items-stretch">
          <div className="lg:col-span-5">
            <SprintRoadmapSvg />
          </div>
          <div className="lg:col-span-7">
            <AnnotatedBlueprintSvg
              eyebrow="Readiness & Delivery Path"
              title="From Technical Readiness Assessment to Production Release"
              layers={[
                "Discovery & Wireframe Signoff",
                "Pod Assignment & Repo Setup",
                "Bi-Weekly Staging Demos",
                "Production Launch & Handover",
              ]}
              imageSrc="/images/blog-software-development.svg"
            />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
