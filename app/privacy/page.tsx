"use client"

import Link from "next/link"
import { ArrowRight, Calendar, Database, Eye, Lock, Shield } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"

export default function PrivacyPage() {
  return (
    <StudioPage watermark="PRIVACY">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <StudioReveal>
          <div className="max-w-4xl space-y-5 mb-12 sg-hero-spotlight">
            <StudioEyebrow>01 — Legal &amp; Data Protection</StudioEyebrow>
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-[#e01e1e]" />
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.03] tracking-tight">
                Privacy Policy
              </h1>
            </div>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
              How <strong>SantoGe Technologies</strong> (UK-registered software engineering company with our 80+ person
              India delivery centre) collects, processes, and safeguards personal and enterprise project data under
              UK GDPR, EU GDPR, and international compliance controls.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="sg-tag text-xs">
                <Calendar className="w-3.5 h-3.5 text-[#e01e1e]" />
                Updated 2026
              </span>
              <Link href="/security-compliance" className="sg-tag sg-tag-accent text-xs hover:underline">
                View Security, SOC 2 &amp; GDPR Governance →
              </Link>
            </div>
          </div>
        </StudioReveal>

        <div className="mb-12">
          <AnnotatedBlueprintSvg
            eyebrow="Zero-Retention & Encrypted Data Handling"
            title="GDPR, Private VPC & Client Repository Data Protection Controls"
            layers={[
              "Mutual NDA Before Code Access",
              "Zero Public LLM Training",
              "TLS 1.3 + AES-256 Storage",
              "Client-Owned Cloud & Git",
            ]}
            imageSrc="/images/case-ecommerce.svg"
          />
        </div>

        <div className="sg-glass p-7 sm:p-12 space-y-8">
          <section className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-[#e01e1e] shrink-0" />
              <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">1. Information We Collect</h2>
            </div>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              We collect business contact and project scoping information that you voluntarily submit when you:
            </p>
            <ul className="list-disc list-inside text-sm sm:text-base text-[#3a3a3a] space-y-1.5 ml-2">
              <li>Request an estimate, cost breakdown, or technical architecture audit</li>
              <li>Use our interactive engineering tools (Cost Estimator, ROI Calculator, RFP Generator)</li>
              <li>Sign a Mutual NDA and share technical documentation or repositories</li>
              <li>Communicate with our UK, US, UAE, Canada, Australia, or Europe delivery desks</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <div className="flex items-center gap-2.5">
              <Database className="w-5 h-5 text-[#e01e1e] shrink-0" />
              <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">2. How We Use Information</h2>
            </div>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">We strictly use submitted data to:</p>
            <ul className="list-disc list-inside text-sm sm:text-base text-[#3a3a3a] space-y-1.5 ml-2">
              <li>Prepare engineering roadmaps, architectural recommendations, and fixed/pod proposals</li>
              <li>Execute software development, AI integration, cloud, and QA engagements under contract</li>
              <li>Provide technical support, security notices, and invoicing under UK-registered contracts</li>
              <li>Verify regional timezone compatibility and maintain compliance audit logs</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">
              3. Private AI &amp; Repository Confidentiality
            </h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              Source code, database schemas, proprietary prompts, and RAG knowledge bases accessed during engagements are
              never shared with external parties or used to train public AI foundation models. Production AI deployments run
              inside dedicated client-owned AWS, Azure, or GCP VPC boundaries.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">4. Third-Party Sharing &amp; Storage</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              We do not sell or rent client contact data. Limited operational data is processed strictly through encrypted
              infrastructure providers (such as cloud hosting and transactional email dispatch) under Data Processing
              Agreements (DPAs).
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">
              5. Your GDPR &amp; International Data Rights
            </h2>
            <ul className="list-disc list-inside text-sm sm:text-base text-[#3a3a3a] space-y-1.5 ml-2">
              <li>Request access to, correction of, or permanent deletion of stored contact records</li>
              <li>Restrict or object to specific forms of operational data processing</li>
              <li>Request portable copies of engagement specifications and deliverables</li>
              <li>Withdraw consent or close inquiry records at any time</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">6. Privacy Inquiries</h2>
            <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-black/10 space-y-1 text-sm text-[#3a3a3a]">
              <p>
                <strong>Data Protection Contact:</strong> privacy@santoge.com / hello@santoge.com
              </p>
              <p>
                <strong>Engineering Delivery Centre:</strong> Capital Towers, Statue, Palayam, Thiruvananthapuram, India
              </p>
            </div>
          </section>

          <div className="p-5 rounded-2xl bg-[#FFF5F6] border border-[#FECDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-[#e01e1e] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#3a3a3a]">
                Need our standard Mutual NDA &amp; Security Controls whitepaper prior to architecture review?
              </p>
            </div>
            <Link href="/contact#estimate" className="sg-pill-btn text-xs shrink-0">
              Request Mutual NDA <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
