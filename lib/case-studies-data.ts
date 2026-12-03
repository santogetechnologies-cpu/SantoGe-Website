export interface CaseStudy {
  slug: string
  title: string
  clientDescriptor: string
  clientCountry: string
  industry: string
  image: string
  problem: string
  solution: string
  stack: string[]
  team: string
  timeline: string
  deliverablesCompleted: string[]
  relatedServiceSlug: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "custom-erp-inventory-finance",
    title: "Multi-Warehouse ERP & Automated Order Reconciliation",
    clientDescriptor: "Confidential NDA Reference · Mid-Market Distributor",
    clientCountry: "United Kingdom & Europe Operations",
    industry: "Wholesale & E-Commerce Operations",
    image: "/images/case-ecommerce.svg",
    problem:
      "Disconnected spreadsheets, stock sync delays across regional warehouses, and manual invoice reconciliation slowing daily dispatch.",
    solution:
      "Architected a unified custom inventory, procurement, and billing portal integrated with accounting APIs and automated validation rules.",
    stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "Xero / Accounting API", "AWS"],
    team: "Dedicated Cross-Functional ERP Pod (BA, UI/UX, Devs, QA)",
    timeline: "Phased Multi-Module Rollout",
    deliverablesCompleted: [
      "Unified multi-warehouse inventory ledger & bulk SKU ordering portal",
      "Bi-directional accounting API sync with idempotent retry queues",
      "Role-based warehouse approval workflows & audit logs",
    ],
    relatedServiceSlug: "erp-development",
  },
  {
    slug: "ai-rag-support-knowledge-assistant",
    title: "Enterprise RAG Knowledge Copilot & Ticket Triage Workflow",
    clientDescriptor: "Confidential NDA Reference · B2B SaaS Operations",
    clientCountry: "United States & International Support",
    industry: "B2B SaaS / Customer Operations",
    image: "/images/case-marketing.svg",
    problem:
      "Support and onboarding teams spent excessive time hunting across scattered SOP documents, release notes, and ticketing threads.",
    solution:
      "Built a permission-checked RAG knowledge search assistant and MCP connector surfacing cited answers directly inside existing helpdesk queues.",
    stack: ["Python", "OpenAI / Claude API", "pgvector", "MCP Server", "React"],
    team: "AI Systems Lead, Backend/MCP Engineers & QA",
    timeline: "Pilot to Production Rollout",
    deliverablesCompleted: [
      "Role-permissioned hybrid vector search with source document citations",
      "MCP tool connectors syncing live ticket context securely",
      "Automated golden-dataset evaluation harness & cost telemetry",
    ],
    relatedServiceSlug: "ai-integration",
  },
  {
    slug: "manufacturing-workflow-automation",
    title: "Shop-Floor Quality & Procurement Workflow Portal",
    clientDescriptor: "Confidential NDA Reference · Industrial Manufacturer",
    clientCountry: "Australia & APAC Distribution",
    industry: "Manufacturing & Supply Chain",
    image: "/images/blog-transformation.svg",
    problem:
      "Paper checklists, delayed purchase-order approvals, and fragmented visibility across multi-shift production lines.",
    solution:
      "Delivered a role-based tablet and desktop inspection platform with automated escalation and offline warehouse sync.",
    stack: ["React", "Node.js", "PostgreSQL", "Flutter Tablet App", "Docker"],
    team: "Business Analyst, Full Stack + Mobile Devs & Automated QA",
    timeline: "Modular Delivery Cadence",
    deliverablesCompleted: [
      "Offline-resilient tablet inspection checklists with photo/batch capture",
      "Multi-tier procurement approval workflows & vendor RFQ tracking",
      "Shift-level production visibility dashboard for plant managers",
    ],
    relatedServiceSlug: "custom-software-development",
  },
  {
    slug: "predictive-analytics-data-pipeline",
    title: "Real-Time Demand & Margin Analytics Dashboard",
    clientDescriptor: "Confidential NDA Reference · Multi-Channel Retail Group",
    clientCountry: "UAE & GCC Retail Market",
    industry: "Retail & Analytics",
    image: "/images/blog-business-analytics.svg",
    problem:
      "Delayed weekly CSV exports prevented merchandising teams from spotting slow-moving SKUs and margin leaks early.",
    solution:
      "Implemented automated ETL pipelines feeding live cohort, SKU profitability, and inventory forecasting dashboards.",
    stack: ["Python", "Apache Spark / Airflow", "PostgreSQL", "Next.js BI", "Azure"],
    team: "Data Engineering Lead, Python Backend & Frontend BI Developers",
    timeline: "Sprint-Based Pipeline Build",
    deliverablesCompleted: [
      "Automated ETL connectors consolidating POS, e-commerce, and supplier costs",
      "Interactive SKU margin & demand anomaly dashboard with role filters",
      "Scheduled executive digest exports & threshold alerts",
    ],
    relatedServiceSlug: "custom-ai-development",
  },
  {
    slug: "legacy-saas-modernization-cloud",
    title: "Multi-Tenant SaaS Re-Architecture & Cloud Cost Optimization",
    clientDescriptor: "Confidential NDA Reference · B2B Technology Scaleup",
    clientCountry: "Canada & North America",
    industry: "B2B SaaS / Technology",
    image: "/images/blog-software-collaboration.svg",
    problem:
      "Monolithic legacy code slowed feature releases and caused manual deployment fragility during customer onboarding.",
    solution:
      "Refactored core billing/auth modules to typed TypeScript/Python services with Terraform IaC, automated CI/CD, and Playwright regression.",
    stack: ["Next.js", "TypeScript", "Node.js", "Terraform", "AWS ECS", "Playwright"],
    team: "Principal Architect, Dedicated Full Stack Pod, QA & DevOps",
    timeline: "Incremental Zero-Downtime Phases",
    deliverablesCompleted: [
      "Row-Level Security multi-tenant PostgreSQL isolation & SAML SSO",
      "Versioned Terraform Infrastructure-as-Code with zero-downtime CI/CD",
      "Automated Playwright E2E regression suite guarding billing & auth",
    ],
    relatedServiceSlug: "cloud-devops",
  },
  {
    slug: "healthcare-patient-booking-portal",
    title: "Patient Portal & Automated Intake Triage System",
    clientDescriptor: "Confidential NDA Reference · Multi-Clinic Healthcare Provider",
    clientCountry: "United Kingdom Private Healthcare",
    industry: "Healthcare & Clinics",
    image: "/images/blog-software-development.svg",
    problem:
      "Phone-heavy manual intake and fragmented appointment spreadsheets created high administrative overhead.",
    solution:
      "Built a WCAG-conscious patient portal with automated SMS/email reminders, structured digital intake, and clinician scheduling views.",
    stack: ["Next.js", "Python", "PostgreSQL", "FHIR API", "UK GDPR Cloud"],
    team: "UI/UX Designer, Full Stack Engineers & Healthcare Compliance QA",
    timeline: "Discovery & Phase 1 Release",
    deliverablesCompleted: [
      "Self-service online booking & pre-visit structured digital intake forms",
      "FHIR API clinic synchronization with UK regional VPC hosting",
      "Automated appointment confirmation & reminder workflows",
    ],
    relatedServiceSlug: "web-app-development",
  },
]

export const caseStudiesBySlug: Record<string, CaseStudy> = Object.fromEntries(
  caseStudies.map((c) => [c.slug, c]),
)
