import type { FaqItem } from "@/lib/faq-data"

export interface SolutionPageData {
  slug: string
  sector: string
  metaTitle: string
  metaDescription: string
  h1: string
  answerFirst: string
  complianceNote: string
  painPoints: string[]
  architectureModules: { title: string; detail: string }[]
  stack: string[]
  indicativeRange: string
  timeline: string
  relatedServiceSlug: string
  relatedCaseSlug: string
  faqs: FaqItem[]
}

export const solutionsData: SolutionPageData[] = [
  {
    slug: "healthcare-software-ai-development",
    sector: "Healthcare & Clinics",
    metaTitle: "Healthcare Software & AI Development | FHIR & Patient Portals",
    metaDescription:
      "Build GDPR/HIPAA-conscious patient portals, HL7/FHIR integrations & clinical AI workflows with 80+ engineers. UK & India studio, India delivery.",
    h1: "Healthcare Software & AI Systems — Patient Portals, FHIR Integrations & Triage",
    answerFirst:
      "Our 80-person engineering studio builds digital front-door patient portals, EHR/EMR API connectors (HL7/FHIR), and private clinical intake assistants for clinics and health-tech firms in the UK, US, Australia, UAE, and Europe under mutual NDA.",
    complianceNote: "HIPAA / UK GDPR / Australian Privacy Act architecture with encrypted storage, audit logs & RBAC",
    painPoints: [
      "Phone-heavy patient scheduling & manual intake forms driving admin overtime",
      "Disconnected billing, lab reporting, and legacy EHR databases",
      "Strict compliance barriers blocking public ChatGPT usage on patient docs",
    ],
    architectureModules: [
      { title: "Self-Service Patient & Clinician Portals", detail: "Appointment booking, automated SMS/email reminders, structured digital intake & consent capture." },
      { title: "HL7 / FHIR Interoperability Spine", detail: "Clean bi-directional EHR/EMR synchronization with retry queues and conflict validation." },
      { title: "Private VPC Clinical Documentation AI", detail: "Zero-data-retention structured summarization and SOP retrieval hosted strictly inside your regional cloud." },
    ],
    stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "HL7 / FHIR APIs", "AWS HIPAA / UK London VPC"],
    indicativeRange: "Scoped by HL7/FHIR endpoints & clinic modules",
    timeline: "8–16 weeks Phase 1",
    relatedServiceSlug: "custom-software-development",
    relatedCaseSlug: "healthcare-patient-booking-portal",
    faqs: [
      {
        question: "Do patient records ever touch public third-party AI training endpoints?",
        answer: "Never. We deploy strictly on isolated AWS Bedrock, Azure OpenAI private endpoints, or self-hosted VPC environments.",
      },
      {
        question: "Can you connect with existing EHRs like Epic, Athena, or UK clinic systems?",
        answer: "Yes — via standard FHIR R4/REST APIs, HL7 feeds, or structured webhook/SFTP bridges.",
      },
    ],
  },
  {
    slug: "fintech-software-banking-automation",
    sector: "FinTech & Financial Services",
    metaTitle: "FinTech Software & KYC Automation Company | SantoGe",
    metaDescription:
      "Engineer audit-logged B2B fintech platforms, KYC document workflows & double-entry billing ledgers. UK & India studio, 80+ India team. Get quote.",
    h1: "FinTech Software & Automation — Secure Ledgers, KYC Workflows & Risk Dashboards",
    answerFirst:
      "We build multi-currency financial SaaS platforms, automated KYC/KYB document onboarding engines, and immutable double-entry reconciliation portals backed by OWASP security, SOC 2-conscious logging, and owner-led governance.",
    complianceNote: "Immutable audit trails, encryption at rest/transit, least-privilege IAM & strict schema validation",
    painPoints: [
      "Manual PDF/ID verification slowing client onboarding for days",
      "Fragile reconciliation spreadsheets creating month-end audit risk",
      "Legacy monolith APIs struggling with real-time webhook & payment scaling",
    ],
    architectureModules: [
      { title: "Immutable Double-Entry Ledger Engine", detail: "Idempotent transaction processing supporting USD, GBP, EUR, AUD, CAD & AED cleanly." },
      { title: "Automated KYC / KYB Document Triage", detail: "Structured OCR + LLM cross-verification against sanctions/registry APIs with analyst review queues." },
      { title: "Executive Risk & Anomaly Telemetry", detail: "Real-time velocity alerts, threshold triggers, and exportable auditor logs." },
    ],
    stack: ["TypeScript", "Python", "PostgreSQL", "Stripe / SEPA / Open Banking", "Terraform"],
    indicativeRange: "Scoped by ledger integrations & KYC volume",
    timeline: "10–18 weeks",
    relatedServiceSlug: "custom-software-development",
    relatedCaseSlug: "legacy-saas-modernization-cloud",
    faqs: [
      {
        question: "How do you prevent double-charges or race conditions in financial code?",
        answer: "Deterministic idempotency keys, serializable PostgreSQL ledger locks, and automated concurrency integration tests.",
      },
      {
        question: "Can you run independent automated QA on payment flows?",
        answer: "Yes — every build includes Playwright + API contract regression testing against sandbox payment providers.",
      },
    ],
  },
  {
    slug: "ecommerce-erp-inventory-automation",
    sector: "E-Commerce & Wholesale Retail",
    metaTitle: "E-Commerce ERP & Inventory Automation Software | SantoGe",
    metaDescription:
      "Unify multi-warehouse inventory, supplier POs, accounting sync & AI catalog search across Shopify/custom storefronts. 80+ engineers. Free quote.",
    h1: "E-Commerce ERP & Inventory Automation — Eliminate Overselling & Manual Sync",
    answerFirst:
      "Mid-market wholesalers and multi-channel retailers use SantoGe to replace messy spreadsheets and disconnected Shopify/Amazon/warehouse tools with a unified inventory, procurement, and accounting-synced operations platform.",
    complianceNote: "Real-time webhook queues, multi-warehouse SKU tracking & VAT/GST multi-currency support",
    painPoints: [
      "Overselling stock across D2C storefronts, B2B wholesale portals & marketplaces",
      "Hours spent re-keying purchase orders and invoices into Xero/QuickBooks",
      "Poor onsite catalog search causing zero-result product exits",
    ],
    architectureModules: [
      { title: "Central Inventory & Warehouse Sync Engine", detail: "Sub-minute SKU allocation across warehouses, bundles, returns, and B2B price tiers." },
      { title: "B2B Wholesale Self-Service Ordering Portal", detail: "Custom account terms, bulk CSV/SKU ordering, automated invoicing, and order history." },
      { title: "Semantic AI Catalog Search & Margin Analytics", detail: "Natural-language attribute search + real-time SKU profitability dashboards." },
    ],
    stack: ["Next.js", "Node.js / Python", "PostgreSQL", "Shopify / Amazon / Xero APIs", "pgvector"],
    indicativeRange: "Scoped by warehouse count & store integrations",
    timeline: "8–16 weeks phased",
    relatedServiceSlug: "erp-development",
    relatedCaseSlug: "custom-erp-inventory-finance",
    faqs: [
      {
        question: "Can this integrate with Shopify Plus, WooCommerce, and Xero without replacing them?",
        answer: "Yes — we connect directly to your storefront and accounting tools while centralizing inventory and wholesale workflows.",
      },
      {
        question: "Do you handle historical SKU & customer data migration?",
        answer: "Yes, with automated validation scripts checking SKU variants, balances, and open POs.",
      },
    ],
  },
  {
    slug: "manufacturing-supply-chain-erp",
    sector: "Manufacturing & Distribution",
    metaTitle: "Manufacturing & Supply Chain Custom ERP Software | SantoGe",
    metaDescription:
      "Custom BOM, shop-floor QA, procurement approvals & supplier portals tailored to manufacturers. UK & India studio, 80+ India team. Get a free estimate.",
    h1: "Manufacturing & Supply Chain ERP — Custom BOM, Floor Tracking & Procurement",
    answerFirst:
      "We build tailored manufacturing and distribution ERPs—covering Bills of Materials (BOM), vendor quoting, tablet floor QA checks, batch traceability, and automated procurement—without endless per-user license escalations.",
    complianceNote: "Lot/serial batch traceability, offline warehouse tablet apps & immutable quality logs",
    painPoints: [
      "Rigid off-the-shelf ERPs failing your custom BOM or quoting formulas",
      "Paper shop-floor travelers causing delayed visibility into bottlenecks",
      "High extra per-seat fees blocking supplier & warehouse floor logins",
    ],
    architectureModules: [
      { title: "BOM, Work Orders & Shop-Floor Tablet UI", detail: "Offline-resilient Flutter/web tablet screens for operators recording batch progress and QA." },
      { title: "Automated RFQ & Supplier Portal", detail: "Vendor bid comparison, PO approvals, ASN delivery notices, and invoice matching." },
      { title: "Executive Costing & Yield Dashboards", detail: "Track scrap rates, supplier lead-time drift, and unit COGS live." },
    ],
    stack: ["React / Next.js", "Flutter Tablet", "Python / FastAPI", "PostgreSQL", "Docker"],
    indicativeRange: "Phased modular investment by plant/BOM scope",
    timeline: "12–24 weeks modular rollout",
    relatedServiceSlug: "erp-development",
    relatedCaseSlug: "manufacturing-workflow-automation",
    faqs: [
      {
        question: "Will operators on poor factory Wi-Fi lose inspection entries?",
        answer: "No — our tablet interfaces cache locally and sync cleanly once signal returns.",
      },
      {
        question: "Can you migrate off our aging desktop or Access ERP in phases?",
        answer: "Yes — we migrate one department at a time alongside dual-run ledger verification.",
      },
    ],
  },
  {
    slug: "saas-legacy-modernization",
    sector: "B2B SaaS & Enterprise Modernization",
    metaTitle: "Legacy Software & SaaS Modernization Services | SantoGe",
    metaDescription:
      "Refactor slow PHP/.NET/monolith apps to Next.js, TypeScript, Python & cloud CI/CD without downtime. 80+ India team, UK & India studio. Get free audit.",
    h1: "Legacy Software Modernization — Migrate Off Brittle Code Without Downtime",
    answerFirst:
      "We rescue aging, slow, or poorly documented SaaS and internal business apps—executing phased strangler-fig migrations onto clean TypeScript, Next.js, Python, and automated AWS/Azure Terraform infrastructure while keeping live customers running smoothly.",
    complianceNote: "Incremental route-by-route migration, zero data loss, automated regression parity suite",
    painPoints: [
      "Original agency vanished leaving undocumented, fragile code nobody dares edit",
      "Every small feature takes weeks because regressions break unrelated screens",
      "Escalating cloud bills & slow page loads hurting enterprise renewals",
    ],
    architectureModules: [
      { title: "Week 1–2 Independent Codebase & Cloud Audit", detail: "Identify CVE risks, database N+1 bottlenecks, and highest-ROI refactor boundaries." },
      { title: "Strangler-Fig Incremental Replacement", detail: "Ship modernized modules side-by-side behind reverse proxies while retiring legacy endpoints safely." },
      { title: "Automated Playwright & CI/CD Safety Net", detail: "Lock critical auth, billing, and data flows under automated tests before rewriting internals." },
    ],
    stack: ["Next.js", "TypeScript", "Node.js / Python", "PostgreSQL", "Terraform", "Playwright"],
    indicativeRange: "Phased incremental modernization sprints",
    timeline: "6–16 weeks incremental phases",
    relatedServiceSlug: "custom-software-development",
    relatedCaseSlug: "legacy-saas-modernization-cloud",
    faqs: [
      {
        question: "Do we have to freeze new customer features during modernization?",
        answer: "No — incremental strangler-fig modernization lets high-priority roadmap features ship in parallel.",
      },
      {
        question: "Can you audit our current repo before we commit to a full rebuild?",
        answer: "Yes — start with our Free Architecture Audit or a 1–2 week deep codebase audit.",
      },
    ],
  },
  {
    slug: "enterprise-rag-knowledge-systems",
    sector: "Enterprise AI & Knowledge Management",
    metaTitle: "Enterprise Private RAG & Internal AI Search Systems | SantoGe",
    metaDescription:
      "Deploy private VPC AI knowledge assistants over SharePoint, Confluence, PDFs & SQL with citation grounding & RBAC permissions. Free quote.",
    h1: "Enterprise Private RAG Systems — Secure AI Search Across Docs, SOPs & SQL",
    answerFirst:
      "Turn fragmented SharePoint folders, Confluence docs, Google Drive PDFs, and SQL reporting tables into a private, citation-backed company copilot deployed strictly inside your cloud VPC—complete with document-level ACL permissions and evaluation benchmarks.",
    complianceNote: "Zero model training, strict user ACL permission enforcement & citation audit trails",
    painPoints: [
      "Teams banning public ChatGPT over IP leakage while staff waste hours hunting PDFs",
      "Generic RAG prototypes hallucinating numbers or leaking HR/finance docs to wrong roles",
      "No systematic testing framework to verify answer quality",
    ],
    architectureModules: [
      { title: "Multi-Source Incremental Ingestion Connectors", detail: "Live incremental syncing from SharePoint, Google Drive, Notion, Zendesk, and PostgreSQL." },
      { title: "Permission-Aware Hybrid Vector Retrieval", detail: "Combines semantic vector search with exact keyword BM25 and strict per-user ACL filtering." },
      { title: "Golden Evaluation & Token Telemetry Suite", detail: "Automated accuracy regression checks + cost/latency tracking per department." },
    ],
    stack: ["Python", "pgvector / Qdrant", "MCP Servers", "Azure OpenAI / AWS Bedrock", "React"],
    indicativeRange: "Scoped pilot-to-production deployment",
    timeline: "4–8 weeks pilot to production",
    relatedServiceSlug: "ai-integration",
    relatedCaseSlug: "ai-rag-support-knowledge-assistant",
    faqs: [
      {
        question: "How do you guarantee a junior employee cannot query executive board PDFs?",
        answer: "Group/user ACL tokens from your identity provider are enforced inside the vector query filter before chunks ever reach the LLM.",
      },
      {
        question: "Does every answer link back to the exact source document & page?",
        answer: "Yes — strict inline clickable citations are mandatory in our RAG responses.",
      },
    ],
  },
]

export const solutionsBySlug: Record<string, SolutionPageData> = Object.fromEntries(
  solutionsData.map((s) => [s.slug, s]),
)
