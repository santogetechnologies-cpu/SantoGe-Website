"use client"

import { useState } from "react"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanHero, CleanSvgShowcase } from "@/components/clean"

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
5. Contracting Preference: owner-led governance + 80+ India engineering delivery team`

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable: the brief stays selectable on the page
    }
  }

  return (
    <StudioPage watermark="RFP" clean>
      <CleanHero
        art="/rfp-scope-generator"
        crumbs={[{ href: "/tools", label: "Free tools" }, { label: "RFP generator" }]}
        label="Free tool · procurement"
        title="Software and AI scope generator."
        soft="A clear brief in two minutes."
        lead="Choose your system type, integrations and compliance needs. You get a clean engineering brief to copy for internal review, or send to us for a proposal under NDA."
        primary={{ href: "#builder", label: "Build your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate the cost first" }}
      />

      <section id="builder" className="cl-sec scroll-mt-24" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-calc">
            <div className="cl-calc-steps">
              <fieldset>
                <legend className="cl-label">1 · System type</legend>
                <div className="cl-opts cl-opts--2">
                  {domains.map((d) => (
                    <button key={d} type="button" className="cl-opt" aria-pressed={domain === d} onClick={() => setDomain(d)}>
                      {d}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="cl-label">2 · Key integrations</legend>
                <div className="cl-opts cl-opts--2">
                  {integrations.map((x) => (
                    <button key={x} type="button" className="cl-opt" aria-pressed={selectedIntegrations.includes(x)} onClick={() => toggle(x)}>
                      {x}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="cl-label">3 · Compliance and data residency</legend>
                <select aria-label="Compliance and data residency" value={compliance} onChange={(e) => setCompliance(e.target.value)} className="cl-select">
                  {compliances.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </fieldset>

              <fieldset>
                <legend className="cl-label">4 · Primary 90-day goal</legend>
                <textarea aria-label="Primary 90-day goal" rows={3} value={goal} onChange={(e) => setGoal(e.target.value)} className="sg-input resize-none" />
              </fieldset>
            </div>

            <aside className="cl-calc-out">
              <span className="cl-label">Your brief</span>
              <pre className="cl-brief">{generatedBrief}</pre>
              <button type="button" onClick={copyBrief} className="cl-btn">
                {copied ? "Copied" : "Copy brief"}
              </button>
              <a href="#get-quote" className="cl-calc-link">
                Send it to us for a proposal →
              </a>
            </aside>
          </div>
        </div>
      </section>

      <CleanSvgShowcase
        label="From brief to build"
        title="What happens to your scope"
        page="/rfp-scope-generator"
        kind="system"
        alt="Illustration of a scope document becoming a working system"
      />

      <section id="get-quote" className="cl-form scroll-mt-24" style={{ paddingTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm
              defaultService={domain.includes("AI") ? "AI Solution" : domain.includes("ERP") ? "ERP Development" : "Custom Software"}
              estimateRange={`RFP Brief: ${domain} | ${compliance}`}
              sourceLabel="rfp_generator"
            />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
