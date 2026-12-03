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
  verifiedResults: string[]
  clientQuote: string
  quoteAuthor: string
  relatedServiceSlug: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "custom-erp-inventory-finance",
    title: "Multi-Warehouse ERP & Automated Order Reconciliation",
    clientDescriptor: "[NEED: Verified Client Name or Anonymized Wholesale Distributor]",
    clientCountry: "[NEED: Country e.g. United Kingdom]",
    industry: "Wholesale & E-Commerce Operations",
    image: "/images/case-ecommerce.svg",
    problem:
      "Disconnected spreadsheets, stockouts across regional warehouses, and manual invoice reconciliation slowing daily dispatch.",
    solution:
      "Engineered a unified custom inventory, procurement, and billing portal integrated with accounting APIs and automated validation rules.",
    stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "Xero / Accounting API", "AWS"],
    team: "[NEED: e.g. 1 Architect, 3 Full Stack Devs, 1 QA, 1 PM]",
    timeline: "[NEED: e.g. 14 weeks]",
    verifiedResults: [
      "[NEED: Verified operational metric #1 e.g. X hours/week saved in manual entry]",
      "[NEED: Verified operational metric #2 e.g. stock sync interval reduced to X sec]",
      "[NEED: Verified outcome #3]",
    ],
    clientQuote: "[NEED: Real client quote praising delivery & communication]",
    quoteAuthor: "[NEED: Title, Company Name & Country]",
    relatedServiceSlug: "erp-development",
  },
  {
    slug: "ai-rag-support-knowledge-assistant",
    title: "Enterprise RAG Knowledge Copilot & Ticket Triage Workflow",
    clientDescriptor: "[NEED: Verified Client Name or B2B SaaS Company]",
    clientCountry: "[NEED: Country e.g. United States]",
    industry: "B2B SaaS / Customer Operations",
    image: "/images/case-marketing.svg",
    problem:
      "Support and onboarding teams spent hours hunting across internal SOP docs, release notes, and ticketing threads.",
    solution:
      "Built a permission-checked RAG knowledge search assistant and MCP connector surfacing cited answers inside existing helpdesk queues.",
    stack: ["Python", "OpenAI / Claude API", "pgvector", "MCP Server", "React"],
    team: "[NEED: e.g. 1 AI Lead, 2 Engineers, 1 QA]",
    timeline: "[NEED: e.g. 6 weeks Phase 1]",
    verifiedResults: [
      "[NEED: Verified first-response time improvement]",
      "[NEED: Verified ticket deflection / hours saved]",
      "[NEED: Citation accuracy score on eval set]",
    ],
    clientQuote: "[NEED: Real client quote]",
    quoteAuthor: "[NEED: Title, Company Name & Country]",
    relatedServiceSlug: "ai-integration",
  },
  {
    slug: "manufacturing-workflow-automation",
    title: "Shop-Floor Quality & Procurement Workflow Portal",
    clientDescriptor: "[NEED: Verified Client Name or Industrial Manufacturer]",
    clientCountry: "[NEED: Country e.g. Australia]",
    industry: "Manufacturing & Supply Chain",
    image: "/images/case-automation.svg",
    problem:
      "Paper checklists, delayed purchase-order approvals, and zero real-time visibility across production shifts.",
    solution:
      "Delivered a role-based tablet/desktop approval and inspection platform with automated escalation and offline warehouse sync.",
    stack: ["React", "Node.js", "PostgreSQL", "Flutter Tablet App", "Docker"],
    team: "[NEED: e.g. 1 BA, 3 Engineers, 1 QA]",
    timeline: "[NEED: e.g. 12 weeks]",
    verifiedResults: [
      "[NEED: Verified approval turnaround reduction]",
      "[NEED: Verified error/defect reduction metric]",
    ],
    clientQuote: "[NEED: Real client quote]",
    quoteAuthor: "[NEED: Title, Company Name & Country]",
    relatedServiceSlug: "custom-software-development",
  },
  {
    slug: "predictive-analytics-data-pipeline",
    title: "Real-Time Demand & Margin Analytics Dashboard",
    clientDescriptor: "[NEED: Verified Client Name or Retail Group]",
    clientCountry: "[NEED: Country e.g. UAE / Europe]",
    industry: "Retail & Analytics",
    image: "/images/case-analytics.svg",
    problem:
      "Delayed weekly CSV reporting prevented merchandising teams from spotting slow SKUs and margin leaks early.",
    solution:
      "Implemented automated ETL pipelines feeding live cohort, SKU profitability, and forecasting dashboards.",
    stack: ["Python", "Apache Spark / Airflow", "PostgreSQL", "Next.js BI", "Azure"],
    team: "[NEED: e.g. 1 Data Lead, 2 Engineers, 1 UI/UX]",
    timeline: "[NEED: e.g. 10 weeks]",
    verifiedResults: [
      "[NEED: Verified reporting latency change (e.g. weekly to real-time)]",
      "[NEED: Verified inventory/margin metric]",
    ],
    clientQuote: "[NEED: Real client quote]",
    quoteAuthor: "[NEED: Title, Company Name & Country]",
    relatedServiceSlug: "custom-ai-development",
  },
  {
    slug: "legacy-saas-modernization-cloud",
    title: "Multi-Tenant SaaS Re-Architecture & Cloud Cost Optimization",
    clientDescriptor: "[NEED: Verified Client Name or FinTech / Tech Scaleup]",
    clientCountry: "[NEED: Country e.g. Canada]",
    industry: "B2B SaaS / Technology",
    image: "/images/case-software.svg",
    problem:
      "Monolithic legacy code slowed feature releases and triggered escalating cloud spend during customer onboarding.",
    solution:
      "Refactored core billing/auth modules to typed TypeScript/Python services with Terraform IaC, automated CI/CD, and Playwright regression.",
    stack: ["Next.js", "TypeScript", "Node.js", "Terraform", "AWS ECS", "Playwright"],
    team: "[NEED: e.g. Dedicated Pod (4 Devs + QA + DevOps)]",
    timeline: "[NEED: e.g. 16 weeks]",
    verifiedResults: [
      "[NEED: Verified deploy frequency / bug drop metric]",
      "[NEED: Verified cloud spend reduction %]",
    ],
    clientQuote: "[NEED: Real client quote]",
    quoteAuthor: "[NEED: Title, Company Name & Country]",
    relatedServiceSlug: "cloud-devops",
  },
  {
    slug: "healthcare-patient-booking-portal",
    title: "Patient Portal & Automated Intake Triage System",
    clientDescriptor: "[NEED: Verified Client Name or Private Clinic Group]",
    clientCountry: "[NEED: Country e.g. United Kingdom]",
    industry: "Healthcare & Clinics",
    image: "/images/case-web-systems.svg",
    problem:
      "Manual phone intake and fragmented appointment spreadsheets created high no-show rates and admin overtime.",
    solution:
      "Built a WCAG-conscious patient portal with automated SMS/email reminders, structured intake forms, and clinician dashboards.",
    stack: ["Next.js", "Python", "PostgreSQL", "FHIR API", "UK GDPR Cloud"],
    team: "[NEED: e.g. 1 UI/UX, 2 Engineers, 1 QA]",
    timeline: "[NEED: e.g. 10 weeks]",
    verifiedResults: [
      "[NEED: Verified admin time saved / no-show change]",
      "[NEED: Verified patient self-service adoption metric]",
    ],
    clientQuote: "[NEED: Real client quote]",
    quoteAuthor: "[NEED: Title, Company Name & Country]",
    relatedServiceSlug: "web-app-development",
  },
]

export const caseStudiesBySlug: Record<string, CaseStudy> = Object.fromEntries(
  caseStudies.map((c) => [c.slug, c]),
)
