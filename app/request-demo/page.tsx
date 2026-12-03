"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, Play } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const demoTopics = [
  "Custom Software & SaaS Architecture Walkthrough",
  "Custom AI Agents, RAG Copilots & Automation",
  "Custom ERP Development & Legacy Migration",
  "Web, Mobile & Multi-Platform Engineering",
  "Cloud Infrastructure, DevOps & Automated QA",
  "Dedicated 80+ Engineer Pod Resourcing",
]

export default function RequestDemoPage() {
  return (
    <StudioPage watermark="DEMO">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-14">
            <StudioEyebrow>01 — Technical Discovery &amp; Demo</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Book a live software, ERP &amp; AI architecture walkthrough.
            </h1>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
              <strong>Answer-first overview:</strong> Meet directly with a Principal Architect from our 80-person India
              delivery hub under mutual NDA. Walk through technical options, build-vs-buy costs, and timeline ranges
              before committing budget.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#estimate" className="sg-pill-btn">
                Schedule Walkthrough
                <Play className="w-4 h-4" />
              </a>
              <Link href="/cost-estimator" className="sg-pill-btn-outline">
                Try Cost Estimator First <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <div className="mb-12">
          <AnnotatedBlueprintSvg
            eyebrow="30-Minute Live Architecture Demo"
            title="Production System Walkthrough & Delivery Scoping"
            layers={[
              "Live Role-Based UI Demo",
              "RAG & AI Agent Sandbox",
              "Tenant Isolation & Security",
              "Fixed Roadmap & Team Pod",
            ]}
            imageSrc="/images/blog-ai-automation.svg"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          <div className="lg:col-span-5 sg-glass p-8 space-y-5">
            <StudioEyebrow>02 — Session Agenda</StudioEyebrow>
            <h2 className="text-2xl font-semibold">What our engineers cover in 30 minutes</h2>
            <ul className="space-y-3">
              {demoTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-2.5 text-sm text-[#3a3a3a]">
                  <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-black/10 space-y-2 text-xs text-[#4a4a4a]">
              <p>Zero sales fluff — you speak directly with technical leadership.</p>
              <Link href="/how-we-work" className="text-[#e01e1e] font-semibold hover:underline inline-block">
                Read How Our 4-Stage Process Works →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MultiStepEnquiryForm sourceLabel="request_demo_page" />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
