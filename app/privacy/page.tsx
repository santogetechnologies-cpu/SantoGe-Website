import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import { PageArt } from "@/components/clean"

export default function PrivacyPage() {
  return (
    <StudioPage watermark="PRIVACY" clean>
      <section className="cl-hero cl-hero--stage">
        <div className="cl-wrap">
          <div className="cl-hero-grid">
          <div className="cl-hero-copy">
          <span className="cl-label">Legal · updated 2026</span>
          <h1 className="cl-h1">Privacy policy</h1>
          <p className="cl-lead">How SantoGe Technologies, operating in the UK and India, collects, processes and protects personal and project data under UK GDPR, EU GDPR and international controls.</p>
          </div>
          <div className="cl-hero-visual cl-hero-visual--art">
            <PageArt page="/privacy" eager />
          </div>
          </div>
          </div>
      </section>
      <section className="cl-article">
        <div className="cl-wrap">
        <div className="cl-article-body cl-legal">
          <section className="space-y-3">
            <div className="flex items-center gap-2.5">
              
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
              
              <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">2. How We Use Information</h2>
            </div>
            <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">We strictly use submitted data to:</p>
            <ul className="list-disc list-inside text-sm sm:text-base text-[#3a3a3a] space-y-1.5 ml-2">
              <li>Prepare engineering roadmaps, architectural recommendations, and fixed/pod proposals</li>
              <li>Execute software development, AI integration, cloud, and QA engagements under contract</li>
              <li>Provide technical support, security notices, and invoicing under written contracts</li>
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
            <div className="space-y-1">
              <p>
                <strong>Data Protection Contact:</strong> privacy@santoge.com / hello@santoge.com
              </p>
              <p>
                <strong>Engineering Delivery Centre:</strong> Capital Towers, Statue, Palayam, Thiruvananthapuram, India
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
