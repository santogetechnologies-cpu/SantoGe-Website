import { StudioPage } from "@/components/studio-shell"
import CinematicBand from "@/components/cinematic-band"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanIndex, CleanSection, CleanShowcase, CleanSvgShowcase } from "@/components/clean"

const industries = [
  {
    id: 1,
    title: "Healthcare & Medical",
    description: "Patient portals, clinical triage assistants, HL7/FHIR API integrations, and healthcare operations software aligned with privacy standards.",
    solutions: ["Patient & Scheduling Portals", "Document & Clinical RAG", "EHR / Billing Integrations"],
    href: "/services/custom-software-development",
  },
  {
    id: 2,
    title: "E-commerce & Retail",
    description: "Multi-warehouse inventory ERP connectors, AI semantic product search, pricing workflows, and omnichannel customer portals.",
    solutions: ["Inventory & Order Sync", "AI Catalog Search", "Custom Checkout Portals"],
    href: "/services/erp-development",
  },
  {
    id: 3,
    title: "Financial Services & FinTech",
    description: "Audit-logged B2B SaaS platforms, KYC/AML workflow automation, anomaly alerting, and secure banking/payment integrations.",
    solutions: ["Transaction Anomaly ML", "KYC Document Automation", "SOC 2 Ready Architecture"],
    href: "/services/custom-ai-development",
  },
  {
    id: 4,
    title: "Manufacturing & Logistics",
    description: "Custom procurement ERPs, vendor portals, IoT telemetry ingestion, and predictive maintenance dashboards.",
    solutions: ["Custom Supply-Chain ERP", "Maintenance Forecasting", "Warehouse Mobile Apps"],
    href: "/services/erp-development",
  },
  {
    id: 5,
    title: "Education & EdTech",
    description: "Multi-tenant LMS web platforms, student administration ERPs, and adaptive learning assistants.",
    solutions: ["Multi-Tenant LMS Platforms", "Administration ERPs", "AI Study Copilots"],
    href: "/services/saas-mvp-development",
  },
  {
    id: 6,
    title: "Real Estate & PropTech",
    description: "Property management portals, lease automation, investor reporting dashboards, and field inspection mobile apps.",
    solutions: ["Property Management Portals", "Tenant & Lease Automation", "Market BI Dashboards"],
    href: "/services/web-app-development",
  },
  {
    id: 7,
    title: "Automotive & Fleet",
    description: "Fleet dispatch software, driver Flutter apps with offline mode, and telematics data pipelines.",
    solutions: ["Fleet Dispatch Portals", "Offline Driver Mobile Apps", "Route & Service Alerts"],
    href: "/services/mobile-app-development",
  },
  {
    id: 8,
    title: "Travel & Hospitality",
    description: "Custom booking engines, GDS/OTA API integrations, dynamic packaging portals, and multilingual AI support.",
    solutions: ["Booking & GDS Integrations", "24/7 Multilingual AI Agents", "Revenue & Ops Portals"],
    href: "/services/ai-integration",
  },
]

export default function IndustriesPage() {
  return (
    <StudioPage watermark="INDUSTRIES" clean>
      <CleanHero scene="radar"
        label="Industries"
        title="Software for regulated industries."
        soft="Compliant by default."
        lead="Our 80-person engineering centre builds custom software, AI integrations and ERPs around the real workflows of healthcare, finance, retail, manufacturing, logistics and SaaS businesses."
        primary={{ href: "#get-quote", label: "Get an industry estimate" }}
        secondary={{ href: "/case-studies", label: "See case studies" }}
      />

      <CleanSvgShowcase
        label="Finance & Operations"
        title="Automated ledgers, margin analytics and compliance reporting"
        src="/images/industry-finance.svg"
        alt="Animated cost and savings dashboard"
      />

      <CleanSection label={`${industries.length} sectors`} title="Where we work" wide>
        <CleanIndex
          cols={2}
          items={industries.map((i) => ({ href: i.href, title: i.title, text: i.description, meta: i.solutions[0] }))}
        />
      </CleanSection>

      <CleanShowcase label="Compliance" title="Controls you can see, not just read about">
        <LiveInterface kind="compliance" />
      </CleanShowcase>

      <CinematicBand
        kicker="Industries"
        headline="Regulated by default. Fast by design."
        sub="Audit logs, encryption and data residency built in from the first sprint."
        backdrop="SECTORS"
        tone="dark"
        stats={[
          { value: "GDPR", label: "ready" },
          { value: "HIPAA", label: "aligned" },
          { value: "SOC 2", label: "evidence" },
        ]}
      />

      <CleanCta
        label="Next step"
        title="Tell us about your sector."
        text="We reply within 48 hours with an architecture outline, timeline and price."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/solutions", label: "Industry solutions" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="industries_page" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
