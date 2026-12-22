import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import { PageArt } from "@/components/clean"

export default function TermsPage() {
  return (
    <StudioPage watermark="TERMS" clean>
      <section className="cl-hero cl-hero--stage">
        <div className="cl-wrap">
          <div className="cl-hero-grid">
          <div className="cl-hero-copy">
          <span className="cl-label">Legal · updated 2026</span>
          <h1 className="cl-h1">Terms of service</h1>
          <p className="cl-lead">The commercial terms, IP ownership and acceptable use that govern custom software, AI engineering and dedicated team engagements with SantoGe Technologies.</p>
          </div>
          <div className="cl-hero-visual cl-hero-visual--art">
            <PageArt page="/terms" eager />
          </div>
          </div>
          </div>
      </section>
      <section className="cl-article">
        <div className="cl-wrap">
        <div className="cl-article-body cl-legal">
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
            <div className="space-y-1">
              <p>
                <strong>General &amp; Contracting:</strong> hello@santoge.com
              </p>
              <p>
                <strong>Phone:</strong> +91 7708807942
              </p>
            </div>
          </section>

          <aside className="cl-article-aside">
            <span className="cl-label">Questions</span>
            <p>
              Need a mutual NDA or our security controls before an architecture review? <Link href="/contact">Contact us</Link>.
            </p>
          </aside>
        </div>
        </div>
      </section>
    </StudioPage>
  )
}
