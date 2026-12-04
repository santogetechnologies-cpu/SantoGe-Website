"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { HeroOrbitalVisualSvg, SprintRoadmapSvg } from "@/components/animated-visuals"

const stages = [
  {
    code: "01",
    title: "Mutual NDA & Architecture Discovery (Week 1)",
    desc: "Our Business Analysts and Solution Architects audit your workflows, data security boundaries, legacy APIs, and commercial ROI targets — before engineering sprints begin.",
    deliverables: ["Mutual NDA", "System architecture diagram", "Fixed milestone plan & risk log"],
  },
  {
    code: "02",
    title: "UI/UX Prototyping & Data Contract Design (Weeks 2–3)",
    desc: "Figma interactive prototypes and OpenAPI/database schemas are signed off with your stakeholders so zero expensive rework happens mid-build.",
    deliverables: ["Clickable Figma UI", "Database & API contracts", "Sprint backlog in Jira/Linear"],
  },
  {
    code: "03",
    title: "Agile 2-Week Sprints + Automated QA (Weeks 4–10+)",
    desc: "Cross-functional pods (Full Stack, AI/ML, QA, DevOps) ship code to staging every two weeks with automated CI/CD, pull-request reviews, and live demo calls overlapping your timezone.",
    deliverables: ["Staging URL updates every 2 weeks", "Automated Playwright/API test suites", "Security & dependency scans"],
  },
  {
    code: "04",
    title: "Production Rollout, Handover & 100% IP Transfer",
    desc: "Zero-downtime deployment on AWS, Azure, or GCP, runbooks, team training, and 100% code/repository ownership with optional ongoing SLA support.",
    deliverables: ["Full GitHub/GitLab repo ownership", "Terraform/Docker infra docs", "Optional 24/7 SLA maintenance"],
  },
]

export default function HowWeWorkPage() {
  return (
    <StudioPage watermark="PROCESS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — Delivery Governance</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                How our 80-person engineering centre ships on time across timezones.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                <strong>Answer-first overview:</strong> SantoGe Technologies operates in the UK and India, with an 80-person
                in-house delivery centre in India (engineers, AI/ML specialists, QA, UI/UX, PMs, BAs, and DevOps). We
                eliminate outsourcing uncertainty with NDA protection, staging visibility, and full IP transfer.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#estimate" className="sg-pill-btn">
                  Book Architecture Call
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/pricing" className="sg-pill-btn-outline">
                  View Pricing Models
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="4-Stage Delivery Method"
                title="Discovery, Prototyping, Agile Sprints & IP Handover"
                nodes={["Week 1 NDA + ERD", "Figma & Schemas", "2-Wk Playwright QA", "100% Repo Transfer"]}
                footerLeft="Zero Black-Box Code"
                footerRight="Bi-Weekly Staging URLs"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="How we work"
          headline="Scope in week one. Working software every two weeks."
          sub="Fixed architecture sign-off, bi-weekly staging releases and live demos inside your working hours."
          backdrop="PROCESS"
          tone="light"
          stats={[{ value: "Week 1", label: "scope locked" }, { value: "2 wks", label: "sprint cadence" }, { value: "Day 1", label: "repo access" }]}
        />

        <div className="mb-14">
          <SprintRoadmapSvg countryShort="GLOBAL" timeline="6–14 Weeks Phase 1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {stages.map((s) => (
            <div key={s.code} className="sg-glass p-8 space-y-4">
              <span className="sg-mono text-[#e01e1e]">{s.code} — Delivery Stage</span>
              <h2 className="text-2xl font-semibold text-[#111111]">{s.title}</h2>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">{s.desc}</p>
              <ul className="space-y-2 pt-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-sm text-[#222]">
                    <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Timezone overlap table */}
        <div className="sg-glass p-8 sm:p-10 mb-16 space-y-5">
          <StudioEyebrow>02 — Global Collaboration</StudioEyebrow>
          <h2 className="text-2xl sm:text-3xl font-semibold">Guaranteed live meeting overlap by region</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-black/15 text-[#111111]">
                  <th className="py-3 pr-4">Target Market</th>
                  <th className="py-3 pr-4">Billing &amp; Compliance</th>
                  <th className="py-3">Daily Live Sprint Window (IST Delivery)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[#3a3a3a]">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold"><Link href="/uk" className="hover:text-[#e01e1e]">United Kingdom (UK)</Link></td>
                  <td className="py-3.5 pr-4">GBP · UK & India studio · UK GDPR</td>
                  <td className="py-3.5">5–6+ hrs daily overlap (8:30 AM – 2:30 PM GMT)</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold"><Link href="/us" className="hover:text-[#e01e1e]">United States (USA)</Link></td>
                  <td className="py-3.5 pr-4">USD · Mutual NDA · SOC 2 / HIPAA-ready practices</td>
                  <td className="py-3.5">Morning EST / Late IST overlap (8:00 AM – 12:30 PM EST)</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold"><Link href="/au" className="hover:text-[#e01e1e]">Australia (AU)</Link></td>
                  <td className="py-3.5 pr-4">AUD · Privacy Act aligned</td>
                  <td className="py-3.5">6+ hrs full working-day overlap (AEST / AEDT)</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold"><Link href="/ca" className="hover:text-[#e01e1e]">Canada &amp; Europe &amp; UAE</Link></td>
                  <td className="py-3.5 pr-4">CAD / EUR / AED · PIPEDA &amp; GDPR</td>
                  <td className="py-3.5">Full UAE/EU overlap + North America morning overlap</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <MultiStepEnquiryForm sourceLabel="how_we_work" />
      </div>
    </StudioPage>
  )
}
