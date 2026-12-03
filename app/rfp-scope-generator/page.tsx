"use client"

import { useState } from "react"
import { Check, Copy, FileText } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg, SprintRoadmapSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const domains = ["Custom Web / SaaS Platform", "Custom ERP System", "AI Agent / Private RAG", "Mobile App (iOS & Android)"]
const integrations = ["Stripe / Multi-Currency", "Xero / QuickBooks", "Salesforce / HubSpot", "SAP / Legacy SQL", "Shopify / ERP Sync", "SSO / SAML Auth"]
const compliances = ["Standard Mutual NDA", "UK / EU GDPR Residency", "US SOC 2 Ready Audit Logs", "Healthcare HIPAA VPC"]

export default function RfpGeneratorPage() {
  const [domain, setDomain] = useState(domains[0])
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>(["Stripe / Multi-Currency", "SSO / SAML Auth"])
  const [compliance, setCompliance] = useState(compliances[1])
  const [goal, setGoal] = useState("Automate manual operational workflows and ship a scalable customer portal.")
  const [copied, setCopied] = useState(false)

  const toggle = (item: string) => {
    setSelectedIntegrations((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))
  }

  const generatedBrief = `PROJECT RFP BRIEF — ${domain.toUpperCase()}
1. Business Objective: ${goal}
2. Required Integrations: ${selectedIntegrations.length > 0 ? selectedIntegrations.join(", ") : "None specified"}
3. Compliance & Security Boundary: ${compliance}
4. Delivery Requirements:
   - Week 1 architecture specification & Figma UI flows under mutual NDA
   - Automated QA (Playwright/API) + CI/CD staging visibility every 2 weeks
   - Full source code & IP ownership transferred upon completion
5. Contracting Preference: UK-registered governance + 80+ India engineering delivery team`

  return (
    <StudioPage watermark="RFP">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="max-w-4xl space-y-6 mb-12">
          <StudioEyebrow>Free CTO &amp; Procurement Tool</StudioEyebrow>
          <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
            Instant Software &amp; AI Scope / RFP Generator.
          </h1>
          <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-3xl">
            Skip writing blank Word documents. Configure your project domain, integrations, and compliance boundaries
            below to produce a clean engineering brief — copy it for internal review or submit directly for an NDA
            proposal.
          </p>
        </div>

        <TrustStrip />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-6 sg-glass p-7 sm:p-9 space-y-6">
            <span className="sg-mono text-[#e01e1e] block">01 — Configure Brief Parameters</span>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#333] block">Core System Type</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {domains.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDomain(d)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                      domain === d ? "bg-[#e01e1e] text-white border-[#e01e1e]" : "bg-white border-black/15"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#333] block">Key Integrations</span>
              <div className="flex flex-wrap gap-2">
                {integrations.map((intg) => {
                  const active = selectedIntegrations.includes(intg)
                  return (
                    <button
                      key={intg}
                      type="button"
                      onClick={() => toggle(intg)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                        active ? "bg-[#111111] text-white border-[#111111]" : "bg-white border-black/15"
                      }`}
                    >
                      {intg}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="rfp-comp" className="text-xs font-semibold uppercase tracking-wider text-[#333] block">
                Compliance / Data Residency
              </label>
              <select
                id="rfp-comp"
                value={compliance}
                onChange={(e) => setCompliance(e.target.value)}
                className="sg-input"
              >
                {compliances.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="rfp-goal" className="text-xs font-semibold uppercase tracking-wider text-[#333] block">
                Primary 90-Day Goal
              </label>
              <textarea
                id="rfp-goal"
                rows={2}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="sg-input resize-none"
              />
            </div>

            <div className="p-4 rounded-2xl bg-white border border-black/15 space-y-3">
              <div className="flex items-center justify-between">
                <span className="sg-mono inline-flex items-center gap-1.5 text-[#e01e1e]">
                  <FileText className="w-3.5 h-3.5" /> Live RFP Preview
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedBrief)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#e01e1e] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#e01e1e]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied!" : "Copy Brief"}
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-xs font-mono text-[#3a3a3a] leading-relaxed">
                {generatedBrief}
              </pre>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MultiStepEnquiryForm
              defaultService={domain.includes("AI") ? "AI Solution" : domain.includes("ERP") ? "ERP Development" : "Custom Software"}
              estimateRange={`RFP Brief: ${domain} | ${compliance}`}
              sourceLabel="rfp_generator"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-14 items-stretch">
          <div className="lg:col-span-7">
            <AnnotatedBlueprintSvg
              eyebrow="RFP Architecture Companion"
              title="Target Topology Mapped to Your Compliance & Integration Selections"
              layers={[
                domain,
                selectedIntegrations[0] || "SSO & REST Webhooks",
                compliance,
                "CI/CD & Staging Telemetry",
              ]}
              imageSrc="/images/blog-software-collaboration.svg"
            />
          </div>
          <div className="lg:col-span-5">
            <SprintRoadmapSvg />
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
