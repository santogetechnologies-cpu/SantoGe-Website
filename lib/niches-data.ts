import type { FaqItem } from "@/lib/faq-data"

export interface NicheDetail {
  slug: string
  nicheTag: string
  metaTitle: string
  metaDescription: string
  h1: string
  demandSignal: string
  answerFirst: string
  urgentProblems: string[]
  architecturePlan: { step: string; detail: string }[]
  stack: string[]
  timeline: string
  indicativeBudget: string
  relatedServiceSlug: string
  faqs: FaqItem[]
}

export const nicheDetails: NicheDetail[] = [
  {
    slug: "eu-ai-act-gdpr-compliant-ai-engineering",
    nicheTag: "CET / Europe Compliance AI",
    metaTitle: "GDPR & EU AI Act Compliant AI Engineering | SantoGe",
    metaDescription:
      "Deploy EU-resident Azure/AWS VPC RAG, PII redaction & auditable AI agents meeting EU AI Act & GDPR rules. CET overlap, 80+ engineers. Get estimate.",
    h1: "EU AI Act & GDPR-Compliant AI Systems — Private VPC Engineering",
    demandSignal: "High CET / DACH / Benelux demand · Low specialist agency supply",
    answerFirst:
      "European DPOs block generic AI tools because data crosses borders or trains public weights. Our 80-person engineering team deploys zero-retention enterprise RAG and agent workflows pinned inside Frankfurt, Dublin, or Stockholm cloud regions with deterministic PII redaction and audit trails.",
    urgentProblems: [
      "Legal/Works Council blocking ChatGPT projects due to GDPR & US data transfer",
      "Lack of explainable source citations & human-override audit logs under EU AI Act",
      "Cross-role exposure if employees query confidential HR, salary, or medical PDFs",
    ],
    architecturePlan: [
      { step: "01. EU Data Residency & PII Shield", detail: "Deploy inside Frankfurt AWS (eu-central-1) / Azure EU with automated PII presidio redaction before inference." },
      { step: "02. ACL-Enforced Vector Retrieval", detail: "Strict OAuth/Entra ID group permissions enforced at database query layer before LLM prompting." },
      { step: "03. Immutable Audit & Eval Logs", detail: "Every query, prompt version, citation document, and human approval stored cleanly for compliance review." },
    ],
    stack: ["Python / FastAPI", "Azure OpenAI EU / AWS Bedrock Frankfurt", "pgvector / Qdrant", "Microsoft Entra SSO", "Terraform"],
    timeline: "4–8 weeks compliant Phase 1 pilot",
    indicativeBudget: "[NEED: e.g. €10,000–€40,000 EUR]",
    relatedServiceSlug: "ai-integration",
    faqs: [
      {
        question: "Can prompts and vectors stay 100% inside Germany / European Union servers?",
        answer: "Yes — Terraform configs lock storage, PostgreSQL pgvector, and LLM endpoints exclusively to EU regions.",
      },
      {
        question: "Do your engineers overlap Central European Time (CET)?",
        answer: "Yes — 4–5+ hours daily live CET overlap from 08:30–13:30 CET.",
      },
    ],
  },
  {
    slug: "mcp-server-agent-integration-for-erp-crm",
    nicheTag: "Low-Supply Enterprise AI Niche",
    metaTitle: "Custom MCP Server Development for ERP & CRM | SantoGe",
    metaDescription:
      "Hire engineers building secure Model Context Protocol (MCP) servers connecting AI agents to SAP, NetSuite, Salesforce, SQL & internal APIs.",
    h1: "Model Context Protocol (MCP) Server & Agent Integration for Enterprise Systems",
    demandSignal: "Bleeding-edge MCP enterprise demand · Nearly zero specialized suppliers",
    answerFirst:
      "Connect Claude, OpenAI, and internal AI copilots directly to your live CRM, ERP, Postgres databases, and ticketing APIs via hardened Model Context Protocol (MCP) servers — enforcing strict RBAC, rate limits, and dry-run approval gates.",
    urgentProblems: [
      "AI chatbots disconnected from real-time inventory, CRM deal status, or ERP ledgers",
      "Security risks from giving raw SQL credentials to experimental LLM agents",
      "Hardcoded brittle API prompts breaking whenever internal schemas evolve",
    ],
    architecturePlan: [
      { step: "01. Typed MCP Tool Schema Contracts", detail: "Define read-only vs scoped-write tools with strict Zod/Pydantic parameter validation." },
      { step: "02. OAuth Token Delegation & RBAC", detail: "Every MCP call executes strictly under the calling user's existing CRM/ERP permissions." },
      { step: "03. Confirmation Gates & Telemetry", detail: "Write operations emit human-readable diffs requiring 1-click user confirmation + OpenTelemetry audit logs." },
    ],
    stack: ["TypeScript MCP SDK", "Python FastMCP", "OAuth 2.1", "PostgreSQL", "SAP / Salesforce / HubSpot / Xero APIs"],
    timeline: "3–6 weeks per enterprise MCP suite",
    indicativeBudget: "[NEED: e.g. $8,000–$30,000 USD]",
    relatedServiceSlug: "ai-integration",
    faqs: [
      {
        question: "Why use an MCP server instead of custom webhooks or prompt plugins?",
        answer: "MCP standardizes authentication, tool schemas, and context exposure cleanly across Claude, Cursor, ChatGPT, and internal agent runners.",
      },
    ],
  },
  {
    slug: "legacy-erp-spreadsheet-to-cloud-migration",
    nicheTag: "Zero-Downtime Operations Rescue",
    metaTitle: "Replace Excel & Legacy Access/ERP Systems With Cloud Apps",
    metaDescription:
      "Convert mission-critical Excel macros, Microsoft Access DBs & aging on-premise ERPs into fast multi-user web platforms. 80+ India team, UK entity.",
    h1: "Excel, Access & Legacy Desktop ERP to Cloud Web App Migration",
    demandSignal: "High mid-market UK / CET / US urgent operational replacement demand",
    answerFirst:
      "When a 50–300 person distributor, factory, or brokerage runs pricing, inventory, and dispatch inside fragile Excel sheets or old Access/VB6 apps, one broken macro halts revenue. We replace spreadsheet chaos cleanly with typed web ERPs in 8–16 weeks.",
    urgentProblems: [
      "Corrupted multi-tab Excel workbooks, version conflicts & zero mobile/field access",
      "Only one retiring employee understands legacy Microsoft Access VBA formulas",
      "Costly enterprise SaaS ERPs charging excessive per-seat taxes for simple operators",
    ],
    architecturePlan: [
      { step: "01. Formula & Workflow Reverse-Engineering", detail: "Business Analysts document every pricing rule, margin macro, and approval loop in Week 1–2." },
      { step: "02. Clean PostgreSQL + React/Next.js Build", detail: "Fast browser/tablet portals preserving operators' familiar keyboard & bulk-edit workflows." },
      { step: "03. Automated Historical Parity Migration", detail: "Validation scripts verify 100% numeric & ledger parity against legacy Excel/Access totals before switch-over." },
    ],
    stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "Xero / QuickBooks API", "AWS / Azure"],
    timeline: "8–16 weeks phased transition",
    indicativeBudget: "[NEED: e.g. $18,000–$65,000 USD]",
    relatedServiceSlug: "erp-development",
    faqs: [
      {
        question: "Can we still export instant Excel/CSV reports from the new cloud system?",
        answer: "Yes — 1-click formatted XLSX/PDF exports remain alongside live browser dashboards.",
      },
    ],
  },
  {
    slug: "iso-27001-soc2-multi-tenant-saas-remediation",
    nicheTag: "Enterprise Deal Unblocker",
    metaTitle: "SOC 2 & ISO 27001 SaaS Code & Cloud Hardening | SantoGe",
    metaDescription:
      "Unblock enterprise deals fast: fix multi-tenant isolation, RBAC, SSO, Terraform audit logging & OWASP vulnerabilities with our security-focused devs.",
    h1: "SOC 2 & ISO 27001 Technical Remediation for Scaling B2B SaaS",
    demandSignal: "Urgent procurement-blocked startups & scaleups ready to hire immediately",
    answerFirst:
      "Enterprise buyers pause SaaS contracts when vendor security questionnaires flag missing SAML SSO, weak multi-tenant data isolation, manual AWS clicks, or unencrypted backups. Our security-hardening squad remediates code & cloud gaps fast.",
    urgentProblems: [
      "Losing $50k–$200k+ enterprise accounts during infosec procurement reviews",
      "Shared SaaS database lacking strict tenant Row-Level Security (RLS) enforcement",
      "Audit findings on missing dependency CVEs, secrets rotation & centralized log retention",
    ],
    architecturePlan: [
      { step: "01. Gap Audit Against Technical Controls", detail: "Review Auth/SSO, PostgreSQL RLS, IAM roles, KMS encryption, and CI vulnerability scanners." },
      { step: "02. SAML SSO, MFA & Audit Trail Sprint", detail: "Implement Okta/Entra SAML SSO, immutable activity logs, and automated tenant isolation tests." },
      { step: "03. Terraform Cloud Compliance Locks", detail: "Enforce encrypted RDS/S3, WAF rules, least-privilege IAM & automated PR security checks." },
    ],
    stack: ["WorkOS / Auth0 / SAML", "PostgreSQL RLS", "Terraform", "AWS CloudTrail / KMS", "Playwright"],
    timeline: "3–8 weeks focused remediation sprint",
    indicativeBudget: "[NEED: e.g. $8,000–$30,000 USD]",
    relatedServiceSlug: "cloud-devops",
    faqs: [
      {
        question: "Do you sign mutual NDAs before auditing our SaaS repositories?",
        answer: "Yes — mandatory NDA before any repository or AWS read-only IAM access.",
      },
    ],
  },
  {
    slug: "hl7-fhir-clinic-ehr-interoperability",
    nicheTag: "Low-Supply HealthTech Engineering",
    metaTitle: "HL7 & FHIR EHR Integration & Clinic Software | SantoGe",
    metaDescription:
      "Engineer HL7 v2, FHIR R4 API connectors, automated patient intake & private telehealth portals. 80+ India team, UK entity. Get free quote.",
    h1: "HL7 & FHIR EHR Integration + Digital Clinic Automation",
    demandSignal: "High US / UK / AU / UAE clinic modernization demand · Scarce FHIR talent",
    answerFirst:
      "Connect digital patient intake, lab routing, scheduling apps, and AI documentation assistants seamlessly to EHR systems via FHIR R4 and HL7 v2 bridges under HIPAA/UK GDPR privacy boundaries.",
    urgentProblems: [
      "Clinicians re-typing patient web intake forms manually into EHR terminals",
      "Fragile third-party scheduling widgets failing insurance/appointment sync",
      "Lack of in-house developers fluent in FHIR resources & retry dead-letter queues",
    ],
    architecturePlan: [
      { step: "01. FHIR / HL7 Mapping & Sandbox Sync", detail: "Map Patient, Encounter, Appointment, and DiagnosticReport schemas cleanly." },
      { step: "02. Bi-Directional Queue Bridge", detail: "Idempotent webhook/polling workers guaranteeing zero lost appointments or lab updates." },
      { step: "03. WCAG Accessible Patient Portal", detail: "Mobile-friendly booking, digital consent, and encrypted telehealth delivery." },
    ],
    stack: ["Python / FastAPI", "FHIR R4 / HL7 v2", "Next.js", "PostgreSQL", "AWS HIPAA / UK London VPC"],
    timeline: "6–14 weeks",
    indicativeBudget: "[NEED: e.g. $15,000–$65,000 USD]",
    relatedServiceSlug: "custom-software-development",
    faqs: [
      {
        question: "Can all healthcare data stay pinned inside UK, US, EU, or Australian cloud regions?",
        answer: "Yes — we configure strictly isolated regional VPCs matching your national regulations.",
      },
    ],
  },
  {
    slug: "shopify-plus-b2b-wholesale-erp-middleware",
    nicheTag: "Mid-Market Wholesale Niche",
    metaTitle: "Custom B2B Wholesale Portal & Shopify/ERP Middleware",
    metaDescription:
      "Build contract pricing portals, multi-warehouse inventory middleware & Xero/NetSuite/Shopify Plus API sync without bloated ERP fees.",
    h1: "B2B Wholesale Portals & Custom ERP/Accounting Sync Middleware",
    demandSignal: "Wholesalers outgrowing standard Shopify/WooCommerce B2B limitations",
    answerFirst:
      "When distributors outgrow generic storefront plugins—needing customer-specific tiered pricing, credit limits, Net-30 invoicing, and multi-warehouse ERP/Xero sync—we build custom B2B ordering portals & API middleware in 6–12 weeks.",
    urgentProblems: [
      "Wholesale buyers forced to email PDF purchase orders instead of self-ordering online",
      "Inventory drift between warehouse bins, Shopify Plus, Amazon, and accounting ledgers",
      "Expensive middleware apps breaking silently during peak order volume",
    ],
    architecturePlan: [
      { step: "01. Unified Pricing & Credit Rule API", detail: "Real-time SKU tiering, MOQ rules, contract discounts, and Net-30 credit checks." },
      { step: "02. Resilient Webhook & Queue Sync", detail: "Sub-minute bi-directional sync across Shopify/storefront, warehouse WMS & Xero/QuickBooks." },
      { step: "03. Fast Quick-Order B2B Matrix", detail: "Bulk SKU CSV upload, reorder lists, and live delivery status self-service." },
    ],
    stack: ["Next.js", "Node.js / TypeScript", "PostgreSQL", "Shopify GraphQL API", "Xero / NetSuite"],
    timeline: "6–12 weeks",
    indicativeBudget: "[NEED: e.g. $14,000–$55,000 USD]",
    relatedServiceSlug: "erp-development",
    faqs: [
      {
        question: "Can buyers upload large 200-row CSV purchase orders directly?",
        answer: "Yes — instant SKU validation, stock availability checks, and 1-click checkout/PO generation.",
      },
    ],
  },
  {
    slug: "legacy-php-laravel-dotnet-to-nextjs-python",
    nicheTag: "Urgent Code Rescue Niche",
    metaTitle: "Legacy PHP, Laravel & .NET Codebase Rescue & Migration",
    metaDescription:
      "Stabilize unmaintained PHP, Laravel, ASP.NET or older React apps and migrate incrementally to Next.js, TypeScript & Python without downtime.",
    h1: "Legacy PHP / Laravel / .NET Rescue & Incremental Cloud Modernization",
    demandSignal: "High urgent demand from companies whose original dev/agency left",
    answerFirst:
      "Take back control of aging PHP, Laravel, WordPress-app, or legacy .NET systems without risking a risky big-bang rewrite. Our 80-person engineering team audits CVEs first, adds automated regression safety nets, and modernizes module-by-module.",
    urgentProblems: [
      "Original agency gone; zero tests; small edits break production checkout or logins",
      "Unsupported PHP / framework versions triggering security and hosting failures",
      "Extremely slow database queries hurting conversions & SEO rankings",
    ],
    architecturePlan: [
      { step: "01. 1-Week Deep Risk & CVE Triage", detail: "Map fragile database queries, hard-coded secrets, and highest-traffic bottlenecks." },
      { step: "02. Playwright Safety Harness", detail: "Cover critical user revenue paths under automated tests before touching core modules." },
      { step: "03. Zero-Downtime Strangler Upgrade", detail: "Swap high-value screens incrementally to Next.js / TypeScript / Python APIs." },
    ],
    stack: ["Playwright QA", "Next.js / TypeScript", "Python / Node.js", "PostgreSQL", "Docker / AWS"],
    timeline: "2-week rescue stabilization + phased upgrades",
    indicativeBudget: "[NEED: e.g. $6k audit/rescue + phased sprints]",
    relatedServiceSlug: "maintenance-support",
    faqs: [
      {
        question: "Can you take over an undocumented Git repo immediately?",
        answer: "Yes — our Week 1 rescue audit produces clear architecture maps and priority fixes fast.",
      },
    ],
  },
  {
    slug: "voice-ai-multilingual-support-agents",
    nicheTag: "UAE & Europe Multilingual AI",
    metaTitle: "Multilingual AI Support & Voice Agents (EN/AR/DE/FR)",
    metaDescription:
      "24/7 multilingual chat & voice AI agents integrated directly with booking calendars, CRMs & order ERPs for UAE, UK, Europe & US firms.",
    h1: "Multilingual AI Support & Booking Agents — Connected Live to Your CRM",
    demandSignal: "Strong UAE (Arabic/English) & European (DE/FR/NL/EN) service automation demand",
    answerFirst:
      "Automate 24/7 inbound booking qualification, order status lookup, and tier-1 support across English, Arabic, German, French, and Dutch — wired securely into your CRM, calendar, and ERP rather than standalone scripted widgets.",
    urgentProblems: [
      "Missed international leads overnight outside local office hours",
      "Generic FAQ bots unable to look up real bookings, invoices, or lead eligibility",
      "High multilingual support staffing overhead across UAE & Europe",
    ],
    architecturePlan: [
      { step: "01. Grounded Brand & Language Tuning", detail: "Strict terminology, RTL Arabic / European language accuracy, and tone guardrails." },
      { step: "02. Live CRM / Booking Tool Hooks", detail: "Agents query slots, qualify budget/timeline, book meetings, and push leads straight to CRM." },
      { step: "03. Warm Human Handoff", detail: "Seamless WhatsApp, Slack, or Zendesk escalation with full conversation summary." },
    ],
    stack: ["OpenAI / Claude / Realtime APIs", "MCP Tools", "Next.js Widget", "WhatsApp Business API", "CRM Webhooks"],
    timeline: "4–7 weeks pilot to production",
    indicativeBudget: "[NEED: e.g. $10,000–$35,000 USD]",
    relatedServiceSlug: "custom-ai-development",
    faqs: [
      {
        question: "Can the agent book meetings and log qualified leads straight into our CRM?",
        answer: "Yes — via typed MCP/API connectors with full validation and spam checks.",
      },
    ],
  },
]

export const nicheDetailsBySlug: Record<string, NicheDetail> = Object.fromEntries(
  nicheDetails.map((n) => [n.slug, n]),
)
