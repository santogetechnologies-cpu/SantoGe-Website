"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { HeroOrbitalVisualSvg, LiveOverlapTimelineSvg } from "@/components/animated-visuals"
import { hireRoles } from "@/lib/hire-data"
import { hireHubFaqs } from "@/lib/faq-data"

export default function HireDevelopersPage() {
  return (
    <StudioPage watermark="TALENT">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — 80+ In-House Specialists</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Hire Pre-Vetted Software &amp; AI Engineers — Direct From Our 80+ India Hub.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                <strong>Answer-first overview:</strong> Skip unreliable freelance marketplaces and 6-month local recruiting
                cycles. Embed permanent AI/ML, Python, React, Node.js, or Flutter engineers — or an entire cross-functional
                squad — backed by UK-registered contracts, mutual NDA, and 100% IP transfer.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#estimate" className="sg-pill-btn">
                  Request Profiles &amp; Rates <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/pricing" className="sg-pill-btn-outline">
                  View Rate Models
                </Link>
                <Link href="/how-we-work" className="sg-pill-btn-outline">
                  See Vetting &amp; Onboarding
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="Dedicated Permanent Pods"
                title="Hire Pre-Vetted React, Python & AI Engineers"
                nodes={["AI / ML & RAG", "React / Next.js", "Python & Node.js", "Flutter & QA"]}
                footerLeft="0% Broker Markup"
                footerRight="EST · GMT · GST · AEST Overlap"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="Hire developers"
          headline="Senior engineers, inside your team, within days."
          sub="Dedicated, permanent engineers who join your stand-ups, your repositories and your release train."
          backdrop="HIRE"
          tone="light"
          stats={[{ value: "80+", label: "in-house bench" }, { value: "4–6h", label: "daily overlap" }, { value: "0", label: "freelancers" }]}
        />

        <div className="mb-14">
          <LiveOverlapTimelineSvg countryName="Global Client" overlapWindow="4–7h daily live overlap + overnight builds" />
        </div>

        {/* Role Directory Grid */}
        <div className="mb-16 space-y-6">
          <StudioEyebrow>02 — Choose Your Specialization</StudioEyebrow>
          <h2 className="text-3xl font-semibold">Dedicated Engineering Tracks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hireRoles.map((role, idx) => (
              <div key={role.slug} className="sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="sg-mono text-[#e01e1e]">0{idx + 1} · {role.benchAvailability}</span>
                  <h3 className="text-xl font-semibold text-[#111111]">
                    <Link href={`/hire-developers/${role.slug}`} className="hover:text-[#e01e1e]">
                      Hire {role.roleName}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{role.answerFirst}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {role.skillsMatrix[0]?.skills.slice(0, 4).map((sk) => (
                      <span key={sk} className="sg-tag text-xs">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/hire-developers/${role.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e01e1e] pt-3 border-t border-black/10"
                >
                  Rates, Vetting &amp; Availability <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="sg-glass p-8 sm:p-10 mb-16 space-y-5">
          <StudioEyebrow>03 — Honest Trade-Offs</StudioEyebrow>
          <h2 className="text-2xl sm:text-3xl font-semibold">In-House Hiring vs Freelancers vs SantoGe</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-black/15">
                  <th className="py-3 pr-4">Dimension</th>
                  <th className="py-3 pr-4">Onshore In-House</th>
                  <th className="py-3 pr-4">Freelance Marketplaces</th>
                  <th className="py-3 text-[#e01e1e]">SantoGe Dedicated Team</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[#3a3a3a]">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Time to Start</td>
                  <td className="py-3.5 pr-4">2–5 months recruiting</td>
                  <td className="py-3.5 pr-4">1–2 weeks vetting risk</td>
                  <td className="py-3.5 font-medium">Rapid shortlist &amp; direct onboarding</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Total Cost</td>
                  <td className="py-3.5 pr-4">Salary + taxes + recruiter fees</td>
                  <td className="py-3.5 pr-4">Low rate, high rework overhead</td>
                  <td className="py-3.5 font-medium">40–60% lower vs US/UK onshore</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">QA, DevOps &amp; Backup</td>
                  <td className="py-3.5 pr-4">Hire separately</td>
                  <td className="py-3.5 pr-4">None; single point of failure</td>
                  <td className="py-3.5 font-medium inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#e01e1e]" /> 80+ bench support &amp; peer review
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Legal &amp; IP Entity</td>
                  <td className="py-3.5 pr-4">Local employment</td>
                  <td className="py-3.5 pr-4">Cross-border contractor ambiguity</td>
                  <td className="py-3.5 font-medium">UK-registered contract + mutual NDA</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <FaqSection eyebrow="04 — Hiring FAQs" heading="Questions From CTOs & Founders" items={hireHubFaqs} />

        <MultiStepEnquiryForm defaultService="Hire Developers" sourceLabel="hire_developers_hub" />
      </div>
    </StudioPage>
  )
}
