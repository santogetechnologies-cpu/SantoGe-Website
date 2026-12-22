import { clip, clipSentence, midSentence } from "@/lib/text"
import type { FaqItem } from "@/lib/faq-data"

export interface UsProgrammaticPage {
  slug: string
  category: "industry-service" | "tech-hire" | "city-hub" | "city-focus"
  badge: string
  metaTitle: string
  metaDescription: string
  h1: string
  answerFirst: string
  usdRange: string
  timeline: string
  timezoneHighlight: string
  painPoints: string[]
  deliverables: string[]
  architectureFocus: string
  caseBlueprint: {
    title: string
    problem: string
    outcomeFocus: string
    stack: string[]
  }
  relatedSlugs: string[]
  faqs: FaqItem[]
}

interface IndustryProfile {
  key: string
  name: string
  compliance: string
  painPoints: string[]
  stackBonus: string[]
  caseProblem: string
  caseFocus: string
}

interface ServiceProfile {
  key: string
  name: string
  shortVerb: string
  usdRange: string
  timeline: string
  deliverables: string[]
  coreStack: string[]
}

interface TechProfile {
  key: string
  name: string
  skills: string[]
  useCases: string[]
  rateTier: string
}

interface CityProfile {
  key: string
  name: string
  state: string
  tz: string
  localSectors: string
  localContext: string
  localPain: string
}

const usIndustries: IndustryProfile[] = [
  {
    key: "healthcare",
    name: "Healthcare",
    compliance: "HIPAA & HITECH-conscious architecture (BAA-compatible AWS/Azure VPC, FHIR R4/HL7 v2)",
    painPoints: [
      "Clinicians losing hours manually copying web patient intake into EHR terminals",
      "Disconnected telehealth, lab reporting, and insurance eligibility APIs",
      "Zero-tolerance privacy constraints blocking public AI tools on patient records",
    ],
    stackBonus: ["HL7 / FHIR R4", "AWS HIPAA VPC", "Private RAG"],
    caseProblem: "Fragmented multi-clinic scheduling and manual PDF intake creating admin backlogs across US outpatient locations.",
    caseFocus: "Unified WCAG-compliant patient portal with automated EHR sync and encrypted digital triage.",
  },
  {
    key: "fintech",
    name: "FinTech",
    compliance: "SOC 2 Type II ready controls, PCI-DSS scope minimization & immutable ledger audit trails",
    painPoints: [
      "Manual KYB/KYC onboarding slowing merchant or borrower activation for days",
      "Reconciliation drift across ACH, Stripe, Plaid, and internal accounting ledgers",
      "Strict enterprise bank procurement checks failing due to missing RBAC & audit logging",
    ],
    stackBonus: ["Plaid / Stripe / ACH", "PostgreSQL RLS", "KMS Encryption"],
    caseProblem: "Spreadsheet-driven loan and settlement reconciliation delaying daily treasury reporting for US financial operators.",
    caseFocus: "Double-entry idempotent ledger engine with automated exception alerts and SOC 2-ready logging.",
  },
  {
    key: "ecommerce",
    name: "E-Commerce",
    compliance: "PCI-conscious tokenization, US multi-state sales tax integration & ADA accessibility",
    painPoints: [
      "Overselling inventory across Shopify Plus, Amazon, B2B wholesale, and 3PL warehouses",
      "Slow catalog load times and poor search causing abandoned high-intent carts",
      "Manual CSV re-keying between fulfillment centers and QuickBooks/NetSuite",
    ],
    stackBonus: ["Shopify GraphQL", "QuickBooks / NetSuite API", "Semantic Search"],
    caseProblem: "US omni-channel distributor experiencing frequent stockouts between D2C stores and wholesale EDI buyers.",
    caseFocus: "Sub-minute multi-warehouse inventory middleware + custom B2B bulk ordering matrix.",
  },
  {
    key: "manufacturing",
    name: "Manufacturing",
    compliance: "Lot/serial batch traceability, OSHA quality sign-offs & plant-floor offline resilience",
    painPoints: [
      "Rigid off-the-shelf ERPs failing custom multi-level BOM and margin quoting rules",
      "Paper shop-floor inspection sheets delaying plant bottleneck visibility",
      "Per-seat ERP fees making supplier and floor-operator logins unaffordable",
    ],
    stackBonus: ["Offline Tablet Flutter", "BOM / Work Orders", "Vendor RFQ"],
    caseProblem: "Multi-plant US fabricator relying on fragile Excel costing workbooks and manual shop travelers.",
    caseFocus: "Custom modular ERP with offline floor tablets, automated RFQ approvals, and real-time COGS dashboards.",
  },
  {
    key: "logistics",
    name: "Logistics & Supply Chain",
    compliance: "ELD/telematics ingestion, EDI X12 / API carrier bridges & proof-of-delivery capture",
    painPoints: [
      "Dispatchers juggling spreadsheets, carrier portals, and driver phone calls manually",
      "Lost signatures and failed photo uploads inside rural/warehouse cellular dead zones",
      "Delayed detention and freight-bill auditing eroding thin carrier margins",
    ],
    stackBonus: ["EDI X12 / JSON", "Offline Flutter GPS", "Live Dispatch Map"],
    caseProblem: "Regional US freight brokerage lacking real-time driver status and automated bill-of-lading reconciliation.",
    caseFocus: "Offline driver mobile app + live dispatch portal cutting manual check-calls and invoice delays.",
  },
  {
    key: "real-estate",
    name: "Real Estate & PropTech",
    compliance: "RESO Web API / MLS alignment, Fair Housing audit logs & tenant escrow separation",
    painPoints: [
      "Fragmented property management, lease abstraction, and investor payout spreadsheets",
      "Slow lead follow-up costing brokerage teams qualified buyer & commercial tenant deals",
      "Legacy desktop property software unusable on mobile site walkthroughs",
    ],
    stackBonus: ["RESO MLS APIs", "Stripe ACH Rent", "Lease OCR AI"],
    caseProblem: "Multi-state property group manually extracting renewal clauses from hundreds of commercial lease PDFs.",
    caseFocus: "AI lease-abstraction pipeline + self-service tenant and owner financial portal.",
  },
  {
    key: "edtech",
    name: "EdTech & Training",
    compliance: "FERPA / COPPA-conscious data partitioning, LTI 1.3 LMS integration & WCAG 2.1 AA",
    painPoints: [
      "Legacy LMS portals unable to handle live cohort video, assessments, and institutional SSO",
      "Rising AWS media bills during seasonal university & school district traffic surges",
      "Support burden answering repetitive student/instructor syllabus questions",
    ],
    stackBonus: ["LTI 1.3 / Clever SSO", "Next.js SSR", "Cited Tutor RAG"],
    caseProblem: "US workforce training provider hitting concurrency timeouts during nationwide corporate cohort rollouts.",
    caseFocus: "Auto-scaling multi-tenant SaaS LMS with district SSO and private course knowledge copilot.",
  },
  {
    key: "saas",
    name: "B2B SaaS",
    compliance: "SOC 2 Type II preparation, SAML 2.0/OIDC SSO, Row-Level Security (RLS) & GDPR/CCPA",
    painPoints: [
      "Enterprise deals stalling over missing Okta SAML SSO, audit trails & tenant isolation",
      "Developer teams bogged down fighting legacy bugs instead of shipping roadmap features",
      "Customer demand for embedded AI copilots without leaking cross-tenant training data",
    ],
    stackBonus: ["WorkOS / SAML", "PostgreSQL RLS", "Stripe Metered"],
    caseProblem: "Series A US SaaS platform blocked by enterprise infosec reviews while carrying fragile billing webhooks.",
    caseFocus: "Hardened multi-tenant SaaS core, metered Stripe billing, Okta SSO & automated Playwright CI.",
  },
  {
    key: "insurance",
    name: "InsurTech",
    compliance: "ACORD XML / Carrier API alignment, claims PII redaction & policy state auditability",
    painPoints: [
      "Manual underwriting & FNOL claims triage creating week-long policy turnarounds",
      "Siloed broker quoting portals disconnected from legacy policy administration cores",
      "High adjuster hours wasted summarizing medical/damage PDFs manually",
    ],
    stackBonus: ["ACORD / Carrier APIs", "Document AI OCR", "RBAC Portals"],
    caseProblem: "Specialty US MGA processing broker submissions manually via email attachments and multi-tab Excel raters.",
    caseFocus: "Automated submission intake & AI document extraction wired straight to policy underwriting screens.",
  },
  {
    key: "legal-services",
    name: "LegalTech & Compliance",
    compliance: "Zero-data-retention confidential VPC AI, matter-level ACL barriers & ethical wall separation",
    painPoints: [
      "Attorneys prohibited from using public ChatGPT due to client confidentiality privilege",
      "Associates spending hours searching thousands of case briefs, depositions & contract clauses",
      "Outdated client matter portals offering zero real-time billing or milestone transparency",
    ],
    stackBonus: ["Zero-Retention VPC", "Matter ACL pgvector", "Citation RAG"],
    caseProblem: "Mid-sized US law firm unable to search 10+ years of internal precedent memos securely.",
    caseFocus: "Private VPC matter-scoped RAG copilot enforcing strict ethical-wall permissions and page citations.",
  },
]

const usServices: ServiceProfile[] = [
  {
    key: "custom-software-development",
    name: "Custom Software Development",
    shortVerb: "Engineer bespoke",
    usdRange: "$15,000 – $95,000+ USD (Fixed or Monthly Pod)",
    timeline: "8–18 weeks Phase 1 production rollout",
    deliverables: ["Architecture blueprint & ERD under mutual NDA", "Clean TypeScript/Python source in your GitHub", "Automated Playwright & API test suite"],
    coreStack: ["Next.js", "TypeScript", "Python / FastAPI", "PostgreSQL"],
  },
  {
    key: "ai-integration",
    name: "AI Integration Services",
    shortVerb: "Embed governed",
    usdRange: "$10,000 – $40,000 USD per workflow pilot",
    timeline: "4–8 weeks pilot to evaluated production",
    deliverables: ["Zero-retention AWS/Azure VPC LLM gateway", "MCP tool servers wired into CRM/ERP APIs", "Automated hallucination & token cost eval suite"],
    coreStack: ["Azure OpenAI / Bedrock", "MCP Protocol", "pgvector", "Python"],
  },
  {
    key: "custom-ai-development",
    name: "Custom AI & Agent Development",
    shortVerb: "Build proprietary",
    usdRange: "$18,000 – $85,000+ USD",
    timeline: "6–14 weeks from data audit to launch",
    deliverables: ["Multi-step agentic orchestration with approval gates", "Clean ETL & predictive ML pipelines", "Explainable citations & operator review consoles"],
    coreStack: ["PyTorch / XGBoost", "LangGraph", "Qdrant", "FastAPI"],
  },
  {
    key: "erp-development",
    name: "Custom ERP Development",
    shortVerb: "Architect modular",
    usdRange: "$28,000 – $140,000+ USD phased",
    timeline: "12–24 weeks module-by-module cutover",
    deliverables: ["Double-entry ledger & operational role engine", "Automated Excel/Access/legacy SQL data migration", "QuickBooks, NetSuite, Xero & EDI integrations"],
    coreStack: ["Python / Django", "Next.js", "PostgreSQL", "Docker / AWS"],
  },
  {
    key: "web-app-development",
    name: "Web Application Development",
    shortVerb: "Build high-speed",
    usdRange: "$12,000 – $65,000+ USD",
    timeline: "6–12 weeks Phase 1 launch",
    deliverables: ["SSR Next.js UI tuned for <1.5s US CDN load", "Accessible Figma design system & RBAC auth", "Cross-browser automated E2E QA coverage"],
    coreStack: ["Next.js", "React 18+", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "mobile-app-development",
    name: "Mobile App Development",
    shortVerb: "Launch iOS & Android",
    usdRange: "$15,000 – $75,000+ USD",
    timeline: "8–14 weeks to Apple & Google Play",
    deliverables: ["Single-codebase Flutter iOS & Android apps", "Offline SQLite sync + biometric/push workflows", "App Store & Play Store submission support"],
    coreStack: ["Flutter / Dart", "SQLite / Drift", "Node.js API", "Fastlane"],
  },
  {
    key: "saas-mvp-development",
    name: "SaaS MVP Development",
    shortVerb: "Launch investor-ready",
    usdRange: "$12,000 – $42,000 USD Phase 1 MVP",
    timeline: "6–10 weeks to paying beta users",
    deliverables: ["Multi-tenant workspaces & Row-Level Security", "Stripe seat/metered billing & onboarding flows", "Clean VC due-diligence ready Git codebase"],
    coreStack: ["Next.js", "PostgreSQL RLS", "Stripe", "Auth0 / WorkOS"],
  },
  {
    key: "cloud-devops",
    name: "Cloud & DevOps Engineering",
    shortVerb: "Modernize & harden",
    usdRange: "$6,000 – $35,000 USD setup or retainer",
    timeline: "2–8 weeks IaC & CI/CD transformation",
    deliverables: ["Reproducible Terraform Infrastructure-as-Code", "Zero-downtime blue-green CI/CD pipelines", "FinOps rightsizing reducing wasted US AWS/Azure spend"],
    coreStack: ["AWS / Azure", "Terraform", "Docker / ECS", "GitHub Actions"],
  },
]

const usTechs: TechProfile[] = [
  { key: "ai-ml", name: "AI & ML", skills: ["OpenAI / Claude", "MCP Servers", "PyTorch", "pgvector RAG", "Python FastAPI"], useCases: ["Enterprise RAG assistants", "Autonomous workflow agents", "Predictive demand ML"], rateTier: "$3,800 – $6,800 / mo (Est. Dedicated US Pod)" },
  { key: "python", name: "Python", skills: ["FastAPI", "Django", "SQLAlchemy", "PostgreSQL", "Pytest", "Celery"], useCases: ["SaaS & ERP backends", "AI inference APIs", "Automated ETL data pipelines"], rateTier: "$3,200 – $5,800 / mo USD" },
  { key: "react-nextjs", name: "React & Next.js", skills: ["React 18+", "Next.js App Router", "TypeScript", "Tailwind", "Playwright"], useCases: ["High-speed B2B portals", "Multi-tenant SaaS UIs", "SEO web platforms"], rateTier: "$3,200 – $5,600 / mo USD" },
  { key: "nodejs", name: "Node.js", skills: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Redis / BullMQ"], useCases: ["API integrations", "Stripe billing engines", "Real-time WebSockets"], rateTier: "$3,200 – $5,600 / mo USD" },
  { key: "flutter", name: "Flutter", skills: ["Flutter / Dart", "Riverpod / Bloc", "Offline SQLite", "iOS & Android Channels"], useCases: ["Cross-platform B2B mobile", "Offline field apps", "Client companions"], rateTier: "$3,000 – $5,400 / mo USD" },
  { key: "typescript", name: "Full-Stack TypeScript", skills: ["TypeScript", "Turborepo", "Next.js", "NestJS", "Prisma / Zod"], useCases: ["Unified SaaS monorepos", "End-to-end typed APIs", "Fast MVP launches"], rateTier: "$3,400 – $5,800 / mo USD" },
  { key: "aws-devops", name: "AWS & DevOps", skills: ["AWS / Azure", "Terraform", "Kubernetes / ECS", "GitHub Actions", "Grafana"], useCases: ["Zero-downtime CI/CD", "SOC 2 VPC hardening", "Cloud cost optimization"], rateTier: "$3,600 – $6,400 / mo USD" },
  { key: "postgresql-data", name: "PostgreSQL & Data", skills: ["PostgreSQL", "pgvector", "Apache Spark", "Airflow", "BI Modeling"], useCases: ["Multi-tenant RLS DBs", "High-volume OLTP tuning", "Executive BI pipelines"], rateTier: "$3,400 – $5,800 / mo USD" },
  { key: "mcp-agents", name: "MCP & LLM Agents", skills: ["Model Context Protocol", "OAuth Tool Calling", "Eval Suites", "Guardrails"], useCases: ["CRM/ERP AI actions", "Support automation", "Internal ops copilots"], rateTier: "$4,000 – $7,000 / mo USD" },
  { key: "playwright-qa", name: "QA & Playwright Automation", skills: ["Playwright", "Cypress", "k6 Load Testing", "API Contract QA"], useCases: ["Zero-regression CI/CD", "Checkout/auth E2E suites", "Mobile device testing"], rateTier: "$2,400 – $4,200 / mo USD" },
]

const usHireIntents: { key: string; titlePrefix: string; titleSuffix: string; angle: string }[] = [
  { key: "hire", titlePrefix: "Hire Dedicated", titleSuffix: "Developers", angle: "Embed pre-vetted full-time engineers directly into your US Slack, Jira, and GitHub sprints without recruiting fees." },
  { key: "company", titlePrefix: "", titleSuffix: "Development Company", angle: "Full-cycle fixed milestone or dedicated pod delivery backed by 80+ permanent staff and UK IP contracts." },
  { key: "team", titlePrefix: "Dedicated", titleSuffix: "Engineering Teams", angle: "Deploy complete cross-functional squads (Devs + QA + UI/UX + PM) saving 40–60% vs US onshore burn." },
  { key: "consulting", titlePrefix: "", titleSuffix: "Architecture & Consulting", angle: "Rapid technical audits, legacy rescue, performance optimization, and roadmap de-risking before full build commitment." },
]

const usCities: CityProfile[] = [
  {
    key: "austin",
    name: "Austin",
    state: "TX",
    tz: "CST (Central Time) · Daily morning live overlap + overnight sprint execution",
    localSectors: "SaaS scaleups, AI startups, energy-tech & B2B hardware-software ecosystems",
    localContext: "Austin's rapid startup and corporate relocations have driven local senior engineering rates toward coastal pricing while seed/Series A teams still demand rapid MVP velocity.",
    localPain: "Competitive local Austin tech recruiting slows product launches by 3–5 months unless paired with an experienced offshore pod.",
  },
  {
    key: "tampa",
    name: "Tampa",
    state: "FL",
    tz: "EST (Eastern Time) · 8:00 AM–12:30 PM EST daily engineering overlap",
    localSectors: "Healthcare networks, cybersecurity/SaaS, marine/logistics & regional financial services",
    localContext: "Tampa Bay's growing financial, clinic-network, and distribution corridor increasingly outgrows fragmented legacy software and manual Excel operations.",
    localPain: "Tampa mid-market operators struggle to find integrated BA + AI + full-stack teams locally within realistic capital budgets.",
  },
  {
    key: "denver",
    name: "Denver",
    state: "CO",
    tz: "MST (Mountain Time) · Overlapping morning standups + async overnight builds",
    localSectors: "Aerospace-adjacent tooling, climatetech, outdoor e-commerce & enterprise SaaS",
    localContext: "Front Range Denver and Boulder technology firms balance lean product teams with ambitious enterprise customer security and integration demands.",
    localPain: "Local Denver engineering agencies frequently subcontract overflow work while charging $165+/hr retainers.",
  },
  {
    key: "charlotte",
    name: "Charlotte",
    state: "NC",
    tz: "EST (Eastern Time) · 8:00 AM–12:30 PM EST daily standup overlap",
    localSectors: "Banking/FinTech, insurance operations, logistics & Southeastern corporate HQ tech",
    localContext: "As one of America's largest banking and commercial hubs outside New York, Charlotte organizations demand SOC 2 discipline, clean APIs, and zero-downtime ERP migrations.",
    localPain: "Slow Tier-1 IT vendor procurement cycles delay urgent internal modernization and AI compliance pilots across Charlotte firms.",
  },
  {
    key: "raleigh",
    name: "Raleigh",
    state: "NC",
    tz: "EST (Eastern Time) · 8:00 AM–12:30 PM EST daily engineering overlap",
    localSectors: "Research Triangle healthtech, clinical analytics, biotech workflows & B2B SaaS",
    localContext: "Raleigh-Durham's Research Triangle hosts dense clinical, life-science, and analytical data companies requiring HIPAA-conscious software and ML pipelines.",
    localPain: "Scarcity of engineers experienced simultaneously in Python data engineering, HL7/FHIR workflows, and production Next.js UIs.",
  },
  {
    key: "phoenix",
    name: "Phoenix",
    state: "AZ",
    tz: "MST (Arizona Time) · Morning standups + overnight code commits",
    localSectors: "Manufacturing, wholesale distribution, PropTech/real estate & semiconductor-supply ops",
    localContext: "Greater Phoenix's industrial, warehousing, and Sun Belt real estate boom leaves fast-growing operators straining outdated desktop ERPs and spreadsheets.",
    localPain: "Multi-site distribution and manufacturing workflows break when forced inside rigid off-the-shelf software templates.",
  },
  {
    key: "salt-lake-city",
    name: "Salt Lake City",
    state: "UT",
    tz: "MST (Mountain Time) · Morning syncs + overnight PR readiness",
    localSectors: "Silicon Slopes B2B SaaS, fintech billing, e-commerce logistics & cloud analytics",
    localContext: "Utah's Silicon Slopes ecosystem prizes capital-efficient B2B SaaS growth — extending venture runway cleanly with senior permanent engineers.",
    localPain: "Scaling from seed MVP to SOC 2-ready multi-tenant SaaS often stalls when early codebases lack Playwright QA and RLS isolation.",
  },
  {
    key: "nashville",
    name: "Nashville",
    state: "TN",
    tz: "CST (Central Time) · Daily morning overlap + overnight shipping",
    localSectors: "Healthcare management groups, clinic networks, hospitality tech & logistics",
    localContext: "Nashville's national healthcare operations concentration creates intense demand for compliant patient scheduling, billing reconciliation, and EHR integrations.",
    localPain: "Clinical and back-office automation projects stall waiting months for specialized US healthcare developers.",
  },
  {
    key: "columbus",
    name: "Columbus",
    state: "OH",
    tz: "EST (Eastern Time) · 8:00 AM–12:30 PM EST daily overlap",
    localSectors: "Midwest retail/ecommerce logistics, insurtech, manufacturing & B2B fintech",
    localContext: "Columbus enterprises modernize legacy .NET/SQL applications, wholesale portals, and supply-chain forecasting across national distribution footprints.",
    localPain: "Finding reliable modernization squads who migrate aging monoliths safely without freezing active customer operations.",
  },
  {
    key: "indianapolis",
    name: "Indianapolis",
    state: "IN",
    tz: "EST (Eastern Time) · 8:00 AM–12:30 PM EST daily overlap",
    localSectors: "B2B SaaS marketing/ops tech, life sciences, distribution ERP & fleet software",
    localContext: "Indianapolis scaleups and industrial leaders pair lean Midwest operational discipline with scalable Next.js, Python, and AI engineering pods.",
    localPain: "Balancing fixed quarterly budgets against evolving product and ERP integration requirements.",
  },
]

const cityFocuses: { key: string; label: string; angle: string; usdRange: string; timeline: string; stack: string[] }[] = [
  {
    key: "custom-software-development",
    label: "Custom Software Development",
    angle: "Bespoke B2B portals, SaaS platforms & API systems engineered under UK/US NDA.",
    usdRange: "$15,000 – $85,000+ USD",
    timeline: "8–16 weeks Phase 1",
    stack: ["Next.js", "TypeScript", "Python", "PostgreSQL"],
  },
  {
    key: "ai-development",
    label: "AI Integration & RAG Systems",
    angle: "Private VPC RAG assistants, MCP tool servers & workflow automation wired to live data.",
    usdRange: "$10,000 – $45,000 USD",
    timeline: "4–8 weeks pilot",
    stack: ["Azure OpenAI / Bedrock", "MCP", "pgvector", "Python"],
  },
  {
    key: "erp-development",
    label: "Custom ERP & Migration",
    angle: "Replace brittle spreadsheets and legacy desktop ERPs module-by-module cleanly.",
    usdRange: "$28,000 – $120,000+ USD",
    timeline: "12–22 weeks phased",
    stack: ["Python / Django", "Next.js", "QuickBooks / NetSuite", "PostgreSQL"],
  },
  {
    key: "saas-mvp-development",
    label: "SaaS & MVP Development",
    angle: "Launch multi-tenant B2B SaaS with Stripe billing & SAML SSO for US investors & buyers.",
    usdRange: "$12,000 – $40,000 USD",
    timeline: "6–10 weeks beta",
    stack: ["Next.js", "PostgreSQL RLS", "Stripe", "Auth0 / WorkOS"],
  },
  {
    key: "web-mobile-apps",
    label: "Web & Mobile App Development",
    angle: "Fast SEO-tuned web portals plus single-codebase Flutter iOS & Android apps.",
    usdRange: "$14,000 – $70,000+ USD",
    timeline: "8–14 weeks launch",
    stack: ["React / Next.js", "Flutter", "Node.js", "AWS"],
  },
  {
    key: "hire-dedicated-developers",
    label: "Dedicated Software Engineers",
    angle: "Embed vetted AI/ML, Python, React, Node.js, QA & DevOps staff from our 80+ bench.",
    usdRange: "40–60% below US onshore cost",
    timeline: "Rapid shortlist & sprint start",
    stack: ["React / Next.js", "Python", "Node.js", "AI/ML", "Playwright"],
  },
]

let cachedPages: UsProgrammaticPage[] | null = null
let cachedBySlug: Record<string, UsProgrammaticPage> | null = null

function buildAllUsPages(): UsProgrammaticPage[] {
  if (cachedPages) return cachedPages
  const list: UsProgrammaticPage[] = []

  // 1. Tier A: 10 Industries x 8 Services = 80 Pages
  for (const ind of usIndustries) {
    for (const svc of usServices) {
      const slug = `${ind.key}-${svc.key}`
      const combinedTitle = `${ind.name} ${svc.name}`
      list.push({
        slug,
        category: "industry-service",
        badge: `US ${ind.name} · ${svc.name}`,
        metaTitle: clip(`${ind.name} ${svc.name} USA | 80+ Devs · SantoGe`, 60),
        metaDescription: clipSentence(`${combinedTitle} for US ${midSentence(ind.name)} firms. ${ind.compliance.split("(")[0].trim()}. NDA first, USD pricing. Free 48h audit.`, 155),
        h1: `${combinedTitle} Company for US Businesses — 80+ Engineers`,
        answerFirst: `${svc.shortVerb} ${midSentence(ind.name)} software platforms built around ${ind.compliance}. Our 80-person India delivery hub contracts directly with you, with daily EST/PST overlap, transparent USD milestones (${svc.usdRange}), and 100% Day-1 Git IP ownership.`,
        usdRange: svc.usdRange,
        timeline: svc.timeline,
        timezoneHighlight: "Daily 8:00 AM–12:30 PM EST live overlap + overnight PR velocity for US teams",
        painPoints: ind.painPoints,
        deliverables: svc.deliverables,
        architectureFocus: `${ind.compliance}. Core stack: ${[...svc.coreStack, ...ind.stackBonus].join(", ")}.`,
        caseBlueprint: {
          title: `US ${ind.name} Reference Architecture (${svc.name})`,
          problem: ind.caseProblem,
          outcomeFocus: ind.caseFocus,
          stack: [...svc.coreStack.slice(0, 2), ...ind.stackBonus],
        },
        relatedSlugs: [
          `${ind.key}-${svc.key === "custom-software-development" ? "ai-integration" : "custom-software-development"}`,
          "hire-ai-ml-developers",
          "austin-software-development",
          "charlotte-software-development",
        ],
        faqs: [
          {
            question: `How much does ${midSentence(combinedTitle)} typically cost for a US business?`,
            answer: `Phase 1 engagements generally range ${svc.usdRange} depending on integrations and ${midSentence(ind.name)} compliance scope — 40–60% lower outlay than purely onshore US agencies.`,
          },
          {
            question: `How do you handle ${midSentence(ind.name)} compliance and data residency in the US?`,
            answer: `All infrastructure deploys strictly inside your own US AWS/Azure region (e.g., us-east-1 or us-west-2) following ${ind.compliance}.`,
          },
          {
            question: "Do we keep 100% ownership of the source code and repositories?",
            answer: "Yes — every commit lands inside your corporate GitHub/GitLab from Sprint 1 under mutual NDA.",
          },
        ],
      })
    }
  }

  // 2. Tier B: 10 Tech Stacks x 4 Hire/Service Intents = 40 Pages
  for (const tech of usTechs) {
    for (const intent of usHireIntents) {
      const slug =
        intent.key === "hire"
          ? `hire-${tech.key}-developers`
          : intent.key === "company"
          ? `${tech.key}-development-company`
          : intent.key === "team"
          ? `dedicated-${tech.key}-team`
          : `${tech.key}-consulting`
      const fullTitle = `${intent.titlePrefix ? intent.titlePrefix + " " : ""}${tech.name} ${intent.titleSuffix}`
      list.push({
        slug,
        category: "tech-hire",
        badge: `US Talent · ${tech.name}`,
        metaTitle: clip(`${fullTitle} USA | From ${tech.rateTier.split(" ")[0]}/mo`, 60),
        metaDescription: clipSentence(`${fullTitle} for US teams. ${clipSentence(intent.angle, 90)} Free estimate.`, 155),
        h1: `${fullTitle} for US Companies — 80+ Permanent Engineering Hub`,
        answerFirst: `${intent.angle} Access vetted ${tech.name} specialists (${tech.skills.slice(0, 4).join(", ")}) at ${tech.rateTier} with daily EST/PST standups and zero freelance markup.`,
        usdRange: tech.rateTier,
        timeline: "Fast candidate shortlist & weekly EST/PST sprint cadence",
        timezoneHighlight: "Direct US EST morning syncs + overnight commits ready every US morning",
        painPoints: [
          `Slow 3–5 month onshore US recruiting for senior ${tech.name} talent`,
          "Solo marketplace contractors dropping off mid-project without backup or QA",
          "Agency retainers charging $150–$220/hr while passing work down silently",
        ],
        deliverables: [
          `Pre-vetted ${tech.name} engineers backed by 80+ internal QA, DevOps & Architecture peers`,
          "Direct Slack/Teams, Jira/Linear & GitHub collaboration in English",
          "Mutual NDA + 100% IP ownership inside your US corporate repositories",
        ],
        architectureFocus: `Specialized production capabilities: ${tech.skills.join(", ")}. Primary US use cases: ${tech.useCases.join("; ")}.`,
        caseBlueprint: {
          title: `US ${tech.name} Delivery Pod Blueprint`,
          problem: `Scaling ${midSentence(tech.useCases[0])} reliably without bloating US onshore engineering payroll.`,
          outcomeFocus: `Dedicated ${tech.name} pod shipping tested production releases bi-weekly at predictable USD cost.`,
          stack: tech.skills,
        },
        relatedSlugs: [
          slug === `hire-${tech.key}-developers` ? `${tech.key}-development-company` : `hire-${tech.key}-developers`,
          "saas-custom-software-development",
          "fintech-ai-integration",
          "austin-saas-mvp-development",
        ],
        faqs: [
          {
            question: `What are monthly USD tiers for ${tech.name} engineers for US teams?`,
            answer: `Indicative dedicated full-time allocation sits around ${tech.rateTier} depending on seniority, with complete transparency before kickoff.`,
          },
          {
            question: "Are your engineers permanent staff or third-party freelancers?",
            answer: "All 80+ specialists are full-time permanent employees inside our delivery hub, backed by senior peer code reviews and automated QA.",
          },
        ],
      })
    }
  }

  // 3. Tier C: 10 Mid-Tier US Cities (10 Hub Pages + 60 Focus Pages = 70 Pages)
  for (const city of usCities) {
    const citySlug = `${city.key}-software-development`
    list.push({
      slug: citySlug,
      category: "city-hub",
      badge: `US Hub · ${city.name}, ${city.state}`,
      metaTitle: clip(`Software & AI Development ${city.name} ${city.state} | SantoGe`, 60),
      metaDescription: clipSentence(`Custom software, ERP & AI engineering for ${city.name} (${city.localSectors.split(",")[0]}). 40-60% USD savings vs local agencies. Free 48h audit.`, 155),
      h1: `Custom Software & AI Development Partner for ${city.name}, ${city.state} Companies`,
      answerFirst: `${city.localContext} ${city.name} businesses partner with our 80-person engineering studio in the UK and India to ship bespoke web apps, ERPs, and AI agents at 40–60% lower cost than local ${city.name} agencies.`,
      usdRange: "$12,000 – $95,000+ USD (Fixed MVP or Monthly Pod)",
      timeline: "6–16 weeks Phase 1 production release",
      timezoneHighlight: city.tz,
      painPoints: [
        city.localPain,
        `High ${city.name} agency day rates squeezing seed/mid-market software budgets`,
        "Need specialized AI/ML, ERP, QA & DevOps under one accountable team",
      ],
      deliverables: [
        `Tailored roadmap for ${city.name}'s core sectors (${city.localSectors})`,
        "Mutual NDA + 100% US/UK IP protection in your GitHub from Sprint 1",
        "Optional Free 48-Hour Website Speed, Security & UX Audit for local firms",
      ],
      architectureFocus: `Serving ${city.name} leaders across ${city.localSectors}. Compliant cloud deployments across AWS us-east / us-west regions.`,
      caseBlueprint: {
        title: `${city.name}, ${city.state} Growth-Stage Architecture Focus`,
        problem: city.localPain,
        outcomeFocus: `Dedicated cross-functional pod aligned to ${city.name} business hours shipping bi-weekly staging builds.`,
        stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "AWS", "AI / RAG"],
      },
      relatedSlugs: [
        `${city.key}-ai-development`,
        `${city.key}-erp-development`,
        `${city.key}-saas-mvp-development`,
        "hire-ai-ml-developers",
      ],
      faqs: [
        {
          question: `How does ${city.name} collaboration work with SantoGe's 80+ engineering team?`,
          answer: `${city.tz}. Your ${city.name} stakeholders join daily Slack/Teams & sprint reviews overlapping your morning workday while coding continues overnight.`,
        },
        {
          question: "How do contracts & payments work for US companies?",
          answer: "Simple USD invoicing backed by clean contractual IP assignment and mutual NDA agreements.",
        },
      ],
    })

    for (const focus of cityFocuses) {
      const fSlug = `${city.key}-${focus.key}`
      list.push({
        slug: fSlug,
        category: "city-focus",
        badge: `${city.name}, ${city.state} · ${focus.label}`,
        metaTitle: clip(`${focus.label} ${city.name}, ${city.state} | SantoGe`, 60),
        metaDescription: clipSentence(`${focus.label} tailored for ${city.name} (${city.localSectors.split(",")[0]}). ${focus.usdRange}. Free 48h audit & estimate.`, 155),
        h1: `${focus.key === "web-mobile-apps" ? "Custom Web and Mobile Apps" : focus.label} for ${city.name}, ${city.state} Businesses`,
        answerFirst: `${focus.angle} Designed specifically for fast-growing ${city.name} teams across ${city.localSectors} seeking ${city.tz.split("·")[0].trim()} collaboration and ${focus.usdRange} transparent scoping.`,
        usdRange: focus.usdRange,
        timeline: focus.timeline,
        timezoneHighlight: city.tz,
        painPoints: [
          city.localPain,
          `Need fast ${midSentence(focus.label)} execution without spending 4 months recruiting in ${city.name}`,
          "Zero tolerance for fragile contractor code or hidden agency markups",
        ],
        deliverables: [
          `Architecture blueprint customized for ${city.name} domain goals`,
          "Bi-weekly staging builds + automated Playwright & API QA",
          "Mutual NDA + clean 100% source code ownership",
        ],
        architectureFocus: `Focused stack for ${city.name} (${city.state}): ${focus.stack.join(", ")}.`,
        caseBlueprint: {
          title: `${city.name} ${focus.label} Delivery Model`,
          problem: `${city.localContext} ${city.localPain}`,
          outcomeFocus: `Predictable USD rollout with senior architects overlapping ${city.name} morning hours.`,
          stack: focus.stack,
        },
        relatedSlugs: [
          citySlug,
          focus.key === "hire-dedicated-developers" ? "hire-react-nextjs-developers" : "saas-custom-software-development",
          cityFocuses.find((x) => x.key !== focus.key)?.key ? `${city.key}-${cityFocuses.find((x) => x.key !== focus.key)!.key}` : citySlug,
        ],
        faqs: [
          {
            question: `What is the typical USD budget for ${midSentence(focus.label)} in ${city.name}?`,
            answer: `Typical projects run ${focus.usdRange} depending on integrations — use our embedded 5-step US Cost Calculator below for an instant PDF breakdown.`,
          },
          {
            question: "Do you offer a free audit before we commit?",
            answer: "Yes — claim our Free 48-Hour Website Speed, Security & UX Audit or Architecture Assessment right on this page.",
          },
        ],
      })
    }
  }

  cachedPages = list
  return list
}

export function getAllUsPages(): UsProgrammaticPage[] {
  return buildAllUsPages()
}

export function getUsPageBySlug(slug: string): UsProgrammaticPage | undefined {
  if (!cachedBySlug) {
    cachedBySlug = Object.fromEntries(buildAllUsPages().map((p) => [p.slug, p]))
  }
  return cachedBySlug[slug]
}

export { usIndustries, usServices, usTechs, usCities }
