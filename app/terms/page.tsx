"use client"

import Link from "next/link"
import { ArrowRight, Calendar, Shield } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

export default function TermsPage() {
  return (
    <StudioPage watermark="TERMS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <StudioReveal>
          <div className="max-w-4xl space-y-5 mb-12 sg-hero-spotlight">
            <StudioEyebrow>01 — Commercial &amp; Legal Terms</StudioEyebrow>
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-[#e01e1e]" />
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.03] tracking-tight">
                Terms of Service
              </h1>
            </div>
            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
              Commercial governance, IP ownership guarantees, and acceptable use terms governing custom software, AI
              engineering, and dedicated team engagements with <strong>SantoGe Technologies</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="sg-tag text-xs">
                <Calendar className="w-3.5 h-3.5 text-[#e01e1e]" />
                Updated 2026
              </span>
              <Link href="/pricing" className="sg-tag sg-tag-accent text-xs hover:underline">
                View Engagement &amp; Contract Models →
              </Link>
            </div>
          </div>
        </StudioReveal>


        <div className="sg-glass p-7 sm:p-12 space-y-8">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">1. Acceptance of Terms</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              By accessing the SantoGe Technologies website, calculators, or technical advisory materials, you agree to
              these Terms of Service. Specific project scopes, SLAs, payment schedules, and deliverables are further
              governed by the executed Master Services Agreement (MSA) and Statement of Work (SOW).
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">2. Engineering &amp; Software Services</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              SantoGe Technologies operates in the United Kingdom and India.
              Services are delivered globally from our permanent delivery centre in India, including:
            </p>
            <ul className="list-disc list-inside text-sm sm:text-base text-[#3a3a3a] space-y-1.5 ml-2">
              <li>Custom Web, SaaS &amp; Enterprise Software Engineering</li>
              <li>Private AI Agents, RAG Copilots, LLM Integration &amp; Data Pipelines</li>
              <li>Custom ERP Systems &amp; Legacy Architecture Modernization</li>
              <li>Cross-Platform Mobile Applications (Flutter, React Native, Native iOS/Android)</li>
              <li>Dedicated Engineering Pods, Cloud DevOps &amp; Playwright QA Automation</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">Invoicing &amp; Payments</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              Invoices can be issued in GBP, USD, EUR, AUD, CAD, AED or INR as agreed in the SOW. Payments are made by
              international bank transfer to SantoGe Technologies&apos; business account in India. Any bank or currency
              conversion charges on the sending side are borne by the client unless the SOW states otherwise.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">3. Client Intellectual Property Ownership</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              Upon settlement of agreed milestone or monthly retainer invoices under the signed MSA/SOW, 100% of custom
              source code, repositories, API schemas, architectural documentation, and software assets engineered
              specifically for your engagement transfer exclusively to you.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">4. Estimates &amp; Calculator Outputs</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              All outputs from our Cost Estimator, ROI Calculator, AWS vs. Azure Estimator, and RFP Generator provide
              indicative 2026 commercial benchmarks in USD, GBP, AED, CAD, AUD, or EUR. Binding fixed-price or monthly
              pod quotes are issued after technical specification review under Mutual NDA.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">5. Limitation of Liability</h2>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
              To the maximum extent permitted by law, liability limitations for commercial engagements are set within the
              applicable MSA, and SantoGe Technologies shall not be liable for indirect or consequential damages arising
              from general informational website usage.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">6. Legal &amp; Contract Inquiries</h2>
            <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-black/10 space-y-1 text-sm text-[#3a3a3a]">
              <p>
                <strong>General &amp; Contracting:</strong> hello@santoge.com
              </p>
              <p>
                <strong>Phone:</strong> +91 7708807942
              </p>
            </div>
          </section>

          <div className="p-5 rounded-2xl bg-[#FFF5F6] border border-[#FECDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#3a3a3a]">
              Ready to lock your project specification under mutual NDA &amp; MSA?
            </p>
            <Link href="/contact#estimate" className="sg-pill-btn text-xs shrink-0">
              Start NDA Conversation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </StudioPage>
  )
}
