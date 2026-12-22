"use client"

import { useState } from "react"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanHero, CleanLinks, CleanSection } from "@/components/clean"

const CONTROLS = [
  "Customer data stored solely inside sovereign regional VPC (AWS us-east-1, London eu-west-2, Dubai me-central-1, etc.)",
  "Private LLM inference zero-data-retention contracts enabled (no model training on client inputs)",
  "PostgreSQL Row-Level Security (RLS) separating multi-tenant workspaces cleanly",
  "SAML 2.0 / OIDC SSO + MFA enforced for enterprise admin roles",
  "Immutable write-once audit logs capturing every PII/PHI/ledger mutation",
  "Automated Playwright regression & security header checks running on every PR",
  "Signed mutual NDA + BAA / DPA + 100% client GitHub IP assignment in place",
  "Encrypted backups verified via periodic restore drills inside separate availability zones",
]

export default function ComplianceChecklistPage() {
  const [checked, setChecked] = useState<number[]>([])

  const toggle = (idx: number) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]))
  }

  const score = Math.round((checked.length / CONTROLS.length) * 100)

  return (
    <StudioPage watermark="COMPLIANCE" clean>
      <CleanHero
        art="/tools/compliance-readiness-checklist"
        crumbs={[{ href: "/tools", label: "Free tools" }, { label: "Compliance checklist" }]}
        label="Free tool · security"
        title="Compliance readiness checklist."
        soft="GDPR, HIPAA, FINRA, FCA and DIFC."
        lead="Check your SaaS, fintech or telehealth stack against 8 engineering controls that enterprise procurement teams and regulators ask about."
        primary={{ href: "#checklist", label: "Start the checklist" }}
        secondary={{ href: "/free-architecture-audit", label: "Request a free audit" }}
      />

      <section id="checklist" className="cl-sec scroll-mt-24" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-calc">
            <div>
              <span className="cl-label">Tick what is already in place</span>
              <div className="cl-opts" style={{ marginTop: 18 }}>
                {CONTROLS.map((ctrl, idx) => (
                  <button key={ctrl} type="button" onClick={() => toggle(idx)} aria-pressed={checked.includes(idx)} className="cl-opt">
                    {ctrl}
                  </button>
                ))}
              </div>
            </div>

            <aside className="cl-calc-out" aria-live="polite">
              <span className="cl-label">Readiness score</span>
              <div className="cl-calc-figure">{score}%</div>
              <div className="cl-calc-sub">
                {checked.length} of {CONTROLS.length} controls in place
              </div>
              <p>
                {checked.length === CONTROLS.length
                  ? "Every control is covered. An independent review is the next sensible step."
                  : "Each open control is a question a security reviewer is likely to raise. We can help you close them."}
              </p>
              <a href="#get-quote" className="cl-btn">
                Close the gaps
              </a>
            </aside>
          </div>
        </div>
      </section>

      <CleanSection label="By regulation" title="Regulated engineering" tone="white">
        <CleanLinks
          items={[
            { href: "/us/hipaa-compliant-telehealth-app-development", label: "HIPAA telehealth development", meta: "US" },
            { href: "/uk/fca-fintech-software-agency", label: "FCA fintech systems", meta: "UK" },
            { href: "/ae/difc-fintech-app-development", label: "DIFC fintech development", meta: "UAE" },
            { href: "/security-compliance", label: "How we handle security and compliance", meta: "Read" },
          ]}
        />
      </CleanSection>

      <section id="get-quote" className="cl-form scroll-mt-24" style={{ paddingTop: 96 }}>
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="tool_compliance" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
