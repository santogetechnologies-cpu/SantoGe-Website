import type { FaqItem } from "@/lib/faq-data"

export interface ServiceDetail {
  slug: string
  metaTitle: string
  metaDescription: string
  h1: string
  eyebrow: string
  answerFirst: string
  costRange: string
  timelineRange: string
  startingTeam: string
  idealFor: string[]
  deliverables: string[]
  processSteps: { stage: string; timing: string; detail: string }[]
  techStack: { category: string; items: string[] }[]
  risksAndMitigation: { risk: string; mitigation: string }[]
  deepOverview: string[]
  relatedServices: string[]
  relatedHire: string
  faqs: FaqItem[]
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "custom-software-development",
    metaTitle: "Custom Software Development Company | 80+ Engineers",
    metaDescription:
      "Bespoke software engineering from a UK-registered 80-person India team. NDA first, 100% code ownership. Request a free architecture estimate.",
    h1: "Custom Software Development Company — 80+ Engineers, Fixed-Price or Dedicated Team",
    eyebrow: "Service 01 — Custom Software",
    answerFirst:
      "We design, engineer, and scale custom B2B software platforms, internal portals, and APIs for companies in the USA, UK, Australia, Canada, UAE, and Europe. Indicative builds start from [NEED: Minimum Budget e.g. $15k USD] with kickoff within [NEED: 1–2 weeks] under mutual NDA and 100% IP transfer.",
    costRange: "[NEED: e.g. $15k–$120k+ USD depending on modules & integrations]",
    timelineRange: "8–20 weeks for Phase 1 production release",
    startingTeam: "1 Solution Architect, 2–4 Engineers, 1 QA, 1 UI/UX, 1 PM",
    idealFor: [
      "Mid-market & enterprise operations outgrowing spreadsheets or brittle legacy tools",
      "Software product owners needing reliable full-cycle backend, frontend & API engineering",
      "Regulated healthcare, logistics & finance teams requiring RBAC, audit logs & SOC 2 / GDPR readiness",
    ],
    deliverables: [
      "Full technical discovery specification, ERD data model & API architecture diagram",
      "Accessible web interface (React / Next.js / TypeScript) + resilient backend services",
      "Third-party ERP, CRM, billing & SSO integrations (REST / GraphQL / Webhooks)",
      "Automated test suite, Docker/Kubernetes CI/CD pipeline & full Git repo ownership",
    ],
    processSteps: [
      { stage: "01. Discovery & NDA", timing: "Week 1", detail: "Business Analysts and Architects lock functional scope, integration contracts, and delivery milestones." },
      { stage: "02. UI/UX & Schema", timing: "Weeks 2–3", detail: "Interactive Figma workflows, role permission matrices, and database schema review." },
      { stage: "03. Sprint Engineering & QA", timing: "Weeks 4–12+", detail: "2-week sprints shipped to staging with automated Playwright regression and weekly client demos." },
      { stage: "04. Production & Handover", timing: "Final Week", detail: "Zero-downtime cloud deployment, documentation, training, and full source-code transfer." },
    ],
    techStack: [
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis"] },
      { category: "Cloud & QA", items: ["AWS", "Azure", "GCP", "Docker", "Playwright", "GitHub Actions"] },
    ],
    risksAndMitigation: [
      { risk: "Scope creep & budget blowouts mid-project", mitigation: "Fixed milestone architecture sign-off in Week 1 and bi-weekly sprint burn-down tracking." },
      { risk: "Vendor lock-in or lost institutional knowledge", mitigation: "100% code in your GitHub/GitLab from Day 1 plus OpenAPI docs and automated CI/CD." },
      { risk: "Timezone friction across US/UK/AU buyers", mitigation: "Dedicated PMs and tech leads overlapping 4–6 hours daily with your core working window." },
    ],
    deepOverview: [
      "Off-the-shelf SaaS rarely fits differentiated commercial workflows once an organization crosses 20–200+ staff. Licensing per-seat tools creates fragmented silos, manual CSV exports, and brittle Zapier glue code that fails under audit or load.",
      "SantoGe's 80-person permanent engineering bench solves that with modular custom software engineered around your exact rules, compliance posture, and unit economics. Contracting through our UK-registered company gives international buyers enforceable IP protection while accessing senior engineering depth in India.",
      "Every module passes automated API contract validation and end-to-end browser QA before staging sign-off, ensuring legacy system replacements run reliably alongside live operations during cutover.",
    ],
    relatedServices: ["erp-development", "ai-integration", "saas-mvp-development", "cloud-devops"],
    relatedHire: "dedicated-team",
    faqs: [
      {
        question: "Do we own 100% of the custom software source code?",
        answer: "Yes. Every line of code, repository commit, cloud script, and design asset belongs 100% to your company upon milestone completion under our UK-registered contract.",
      },
      {
        question: "Can you integrate custom software with Salesforce, SAP, NetSuite, or Xero?",
        answer: "Yes. We engineer bi-directional REST, GraphQL, webhook, and scheduled ETL connectors with idempotency, retry queues, and audit logging.",
      },
      {
        question: "How fast can your team start after signing an NDA?",
        answer: "Discovery typically begins within [NEED: 3–5 business days] of NDA and initial scope confirmation.",
      },
      {
        question: "Should we choose Fixed-Price or a Dedicated Team?",
        answer: "Choose Fixed-Price when requirements are stable for a 6–12 week MVP; choose a Dedicated Team when iterating continuously against customer feedback.",
      },
      {
        question: "What happens if a core developer goes on leave?",
        answer: "With 80+ full-time engineers, knowledge is documented in shared repos and architecture notes so delivery continues uninterrupted.",
      },
    ],
  },
  {
    slug: "ai-integration",
    metaTitle: "AI Integration Services | Add LLMs & Agents to Existing Apps",
    metaDescription:
      "Integrate OpenAI, Anthropic, RAG search & MCP workflows into your CRM, ERP or SaaS without rebuilding. 80+ engineers. Get a free estimate.",
    h1: "AI Integration Services — Embed LLMs, RAG & Automation Into Existing Software",
    eyebrow: "Service 02 — AI Integration",
    answerFirst:
      "We connect production LLMs, Model Context Protocol (MCP) tool servers, and semantic RAG search directly into your existing ERP, CRM, support desk, or SaaS platform without disrupting live operations. Pilots ship in 4–8 weeks starting from [NEED: Minimum Budget].",
    costRange: "[NEED: e.g. $10k–$45k USD per workflow / pilot]",
    timelineRange: "4–8 weeks for production pilot + evals",
    startingTeam: "1 AI/ML Architect, 1–2 AI Engineers, 1 Backend/API Engineer, 1 QA",
    idealFor: [
      "SaaS companies adding AI copilots, natural-language reporting, or smart search",
      "Operations teams automating invoice parsing, ticket triage, CRM enrichment & SOP answers",
      "Organizations requiring private VPC/Azure OpenAI hosting so proprietary data never trains public models",
    ],
    deliverables: [
      "Private RAG knowledge pipeline with citation grounding and role-based document permissions",
      "MCP (Model Context Protocol) and function-calling connectors to your databases & SaaS APIs",
      "Automated LLM evaluation harness measuring hallucination rate, latency & token cost",
      "Observability dashboard tracking per-query cost, guardrails, and fallback routing",
    ],
    processSteps: [
      { stage: "01. Use-Case & Data Audit", timing: "Week 1", detail: "Identify high-ROI workflows, latency SLA, privacy boundary (PII redaction), and eval benchmarks." },
      { stage: "02. Sandbox Copilot & Evals", timing: "Weeks 2–4", detail: "Build retrieval/tool-calling prototype against real historical queries with golden accuracy tests." },
      { stage: "03. Guardrails & UI Embed", timing: "Weeks 5–6", detail: "Stream responses cleanly into your existing web/Slack/Teams UI with audit trails & human approval loops." },
      { stage: "04. Production Monitoring", timing: "Weeks 7–8", detail: "Deploy rate limits, prompt versioning, fallback models, and cost-optimization caching." },
    ],
    techStack: [
      { category: "Models & Protocol", items: ["OpenAI API", "Anthropic Claude", "Gemini", "MCP Servers", "Open-weight LLMs"] },
      { category: "Retrieval & Data", items: ["pgvector", "Pinecone", "Qdrant", "Hybrid BM25", "Python / FastAPI"] },
      { category: "Reliability", items: ["Evaluation suites", "OpenTelemetry", "PII Guardrails", "AWS Bedrock / Azure AI"] },
    ],
    risksAndMitigation: [
      { risk: "AI hallucinations causing financial or compliance harm", mitigation: "Strict tool-use schemas, citation-only RAG grounding, deterministic confidence thresholds, and human-in-the-loop actions." },
      { risk: "Runaway LLM API costs at scale", mitigation: "Semantic response caching, tiered model routing (lightweight models for classification), and token budgets." },
      { risk: "Data leakage to third-party foundation providers", mitigation: "Zero-data-retention enterprise endpoints, Azure/AWS Bedrock VPC deployments, or self-hosted models." },
    ],
    deepOverview: [
      "Most companies do not need to replace core software to benefit from AI — they need governed intelligence wired into the ERP, ticketing queue, and knowledge bases teams already live in.",
      "SantoGe bridges deterministic backend engineering with modern AI orchestration. Instead of brittle prompt demos, we build versioned context pipelines, MCP connectors, permission-aware vector indexes, and automated golden-dataset evaluations so accuracy stays measurable after every prompt or model update.",
    ],
    relatedServices: ["custom-ai-development", "custom-software-development", "erp-development", "qa-testing"],
    relatedHire: "ai-ml-engineers",
    faqs: [
      {
        question: "Will our company data train public AI models?",
        answer: "Never. We deploy via zero-retention enterprise APIs, AWS Bedrock, Azure OpenAI, or private VPC inference depending on your compliance requirements.",
      },
      {
        question: "Can AI query our internal PostgreSQL, SharePoint, or CRM securely?",
        answer: "Yes. We enforce document-level and row-level ACL checks at retrieval time so users only get AI answers from records they already have permission to see.",
      },
      {
        question: "How long does it take to integrate an AI workflow into our existing product?",
        answer: "A focused production integration with automated evaluation checks typically takes 4 to 8 weeks.",
      },
      {
        question: "How do you prevent AI agents from taking destructive actions?",
        answer: "Write actions use strict schema validation, role authorization, dry-run previews, and explicit user confirmation gates.",
      },
      {
        question: "Do you support multi-model switching (OpenAI, Claude, Gemini, open models)?",
        answer: "Yes. We abstract model routing behind a unified gateway so you avoid single-vendor lock-in and optimize cost per task.",
      },
    ],
  },
  {
    slug: "custom-ai-development",
    metaTitle: "Custom AI Development Company | Agents, RAG & Predictive ML",
    metaDescription:
      "Build bespoke AI agents, enterprise RAG assistants, computer vision & predictive ML models with our 80+ India team & UK governance. Get estimate.",
    h1: "Custom AI Development — Production AI Agents, RAG Systems & Predictive ML",
    eyebrow: "Service 03 — Custom AI Systems",
    answerFirst:
      "Our AI/ML engineers design standalone intelligent systems: multi-step autonomous agents, enterprise RAG knowledge engines, customer support/sales bots, computer vision inspection, and predictive demand/churn ML pipelines. Kickoff under mutual NDA from [NEED: Minimum Budget].",
    costRange: "[NEED: e.g. $18k–$95k+ USD based on data pipelines & model complexity]",
    timelineRange: "6–16 weeks from data readiness audit to production",
    startingTeam: "1 Lead AI/ML Engineer, 2 ML/Backend Engineers, 1 Data Engineer, 1 QA",
    idealFor: [
      "Enterprises building proprietary AI-native SaaS products or internal decision engines",
      "Healthcare, manufacturing, finance & logistics firms needing forecasting, anomaly detection or vision QA",
      "Teams replacing high-volume manual triage, quoting, or document extraction with audited AI agents",
    ],
    deliverables: [
      "Custom agentic orchestration (planning, tool execution, memory, escalation rules)",
      "Clean ETL feature pipelines, training/fine-tuning scripts & reproducible MLflow registries",
      "Real-time inference APIs with latency SLAs, drift alerts & evaluation scorecards",
      "Intuitive review consoles so operators inspect confidence, citations, and overrides",
    ],
    processSteps: [
      { stage: "01. Feasibility & Data Readiness", timing: "Weeks 1–2", detail: "Inspect data quality, label coverage, baseline accuracy targets, and legal/GDPR constraints." },
      { stage: "02. Baseline Model / Agent PoC", timing: "Weeks 3–5", detail: "Validate real precision/recall or task completion on holdout datasets before full build." },
      { stage: "03. Production Engineering", timing: "Weeks 6–12", detail: "Build scalable inference pipelines, human review UIs, safety guardrails, and monitoring." },
      { stage: "04. Continuous MLOps & Tuning", timing: "Post-Launch", detail: "Automated drift tracking, feedback-loop retraining, and cost/latency tuning." },
    ],
    techStack: [
      { category: "ML & Deep Learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "OpenCV"] },
      { category: "LLM & Agent Stack", items: ["Python", "LangGraph", "MCP", "vLLM", "Qdrant / pgvector"] },
      { category: "Data & MLOps", items: ["Apache Spark", "Airflow", "Docker", "Kubernetes", "AWS SageMaker"] },
    ],
    risksAndMitigation: [
      { risk: "Poor or dirty source data ruining model accuracy", mitigation: "Data audit gate in Week 1–2 with synthetic/automated cleansing before committing full build budget." },
      { risk: "PoC works in notebooks but breaks under concurrent traffic", mitigation: "Load-tested async inference queues, batched GPU serving, and SLO monitoring from Sprint 2." },
      { risk: "Black-box outputs rejected by compliance officers", mitigation: "SHAP/feature attribution reporting, confidence bounds, and linked source documents." },
    ],
    deepOverview: [
      "Off-the-shelf AI SaaS wrappers fall short when your competitive moat relies on proprietary domain workflows, complex multi-system execution, or regulated data that cannot leave controlled infrastructure.",
      "SantoGe's AI/ML division builds end-to-end production systems — pairing classical machine learning (time-series forecasting, anomaly detection, tabular scoring) with governed LLM reasoning and agentic workflows where deterministic rules meet unstructured intelligence.",
    ],
    relatedServices: ["ai-integration", "custom-software-development", "cloud-devops", "qa-testing"],
    relatedHire: "ai-ml-engineers",
    faqs: [
      {
        question: "When should we build a custom ML model vs prompting an LLM?",
        answer: "Use classical ML (XGBoost, forecasting, classification) for structured numerical prediction at low latency and cost; use LLMs/RAG for unstructured text reasoning and workflow execution.",
      },
      {
        question: "Can we retain complete ownership of fine-tuned weights and pipelines?",
        answer: "Yes. Training code, feature pipelines, evaluation suites, and custom weights belong 100% to you.",
      },
      {
        question: "What if our data isn't clean or labeled yet?",
        answer: "Our Phase 1 data readiness audit builds automated extraction, validation, and weak-supervision labeling workflows before model training.",
      },
      {
        question: "Can you deploy models on-premise or inside our private AWS/Azure VPC?",
        answer: "Yes. We regularly containerize inference services for isolated VPCs with zero external network egress.",
      },
      {
        question: "How do you measure AI ROI before spending the full budget?",
        answer: "Every engagement sets quantitative precision, latency, and hours-saved KPIs during Weeks 1–2 validation.",
      },
    ],
  },
  {
    slug: "erp-development",
    metaTitle: "Custom ERP Development Company | Modules, Integration & Migration",
    metaDescription:
      "Build modular custom ERP software or migrate off legacy ERPs with zero downtime. 80+ engineers, UK-registered. Get a free ERP architecture estimate.",
    h1: "Custom ERP Development — Tailored Modules, Integrations & Legacy Migration",
    eyebrow: "Service 04 — Custom ERP",
    answerFirst:
      "We architect custom ERP platforms, unify fragmented inventory/finance/HR/operations modules, and execute phased migrations off rigid legacy ERPs without halting daily business. Modular builds start around [NEED: Minimum Budget] with our dedicated BA + engineering pods.",
    costRange: "[NEED: e.g. $30k–$150k+ USD phased by operational modules]",
    timelineRange: "12–26 weeks via phased module rollouts",
    startingTeam: "1 Business Analyst, 1 ERP Architect, 3–5 Engineers, 1 QA, 1 PM",
    idealFor: [
      "Manufacturers, distributors, healthcare groups & multi-branch enterprises constrained by per-seat ERP bloat",
      "Organizations running disconnected accounting, warehouse, CRM & payroll tools requiring one source of truth",
      "Companies retiring aging on-premise ERPs in safe, zero-downtime phases",
    ],
    deliverables: [
      "Domain workflow blueprint (Inventory, Procurement, Finance, HRMS, CRM, Compliance)",
      "Role-based permission engine, multi-entity accounting & immutable audit trails",
      "Automated data migration scripts with reconciliation checks from legacy SQL/Excel",
      "Bi-directional tax, payment, banking, EDI & hardware/barcode scanner integrations",
    ],
    processSteps: [
      { stage: "01. Operational & BA Mapping", timing: "Weeks 1–3", detail: "Map every approval loop, exception path, ledger rule, and legacy table." },
      { stage: "02. Core Ledger & Auth Spine", timing: "Weeks 4–7", detail: "Build shared user permissions, audit logs, multi-tenant/branch structure, and reporting engine." },
      { stage: "03. Phased Module Rollout", timing: "Weeks 8–20", detail: "Ship Inventory, Procurement, Billing, or Ops modules sequentially with parallel shadow runs." },
      { stage: "04. Data Cutover & Training", timing: "Final Weeks", detail: "Reconciled historical import, staff training sessions, and priority hypercare support." },
    ],
    techStack: [
      { category: "Core Stack", items: ["PostgreSQL", "Python / Django / FastAPI", "Node.js", "React / Next.js"] },
      { category: "Integrations", items: ["Xero / QuickBooks APIs", "Stripe / SEPA / ACH", "EDI", "REST / GraphQL"] },
      { category: "BI & Reporting", items: ["Real-time SQL Views", "PDF/CSV Engines", "AI Anomaly Alerts"] },
    ],
    risksAndMitigation: [
      { risk: "Operational disruption during legacy ERP cutover", mitigation: "Strangler-fig phased migration with automated dual-run data reconciliation before retiring legacy screens." },
      { risk: "Low adoption by floor or finance staff", mitigation: "BAs shadow actual operator clicks in Week 1 so screens match real daily shortcuts rather than generic clutter." },
      { risk: "Inconsistent multi-currency or tax calculations", mitigation: "Immutable double-entry ledger patterns and comprehensive automated financial edge-case tests." },
    ],
    deepOverview: [
      "Off-the-shelf ERP implementations frequently cost multiples of license fees in consultants and workarounds — yet still leave teams exporting spreadsheets to manage unique pricing tiers, regional compliance, or shop-floor routing.",
      "A bespoke ERP built cleanly around your core entity ledger eliminates perpetual user taxes while adapting directly to how your business makes money. Our Business Analysts and 80+ engineers deliver custom ERPs module-by-module so you see measurable operational ROI after Phase 1 instead of waiting two years.",
    ],
    relatedServices: ["custom-software-development", "ai-integration", "cloud-devops", "maintenance-support"],
    relatedHire: "python-developers",
    faqs: [
      {
        question: "Custom ERP vs off-the-shelf ERP — when does custom win?",
        answer: "When licensing + customization exceeds $40k–$100k/yr, when per-seat fees block warehouse/vendor portals, or when unique quoting/operations drive your edge.",
      },
      {
        question: "Can we migrate off spreadsheets or an old desktop ERP safely?",
        answer: "Yes. We write automated validation and dry-run migration scripts verifying row counts and financial balances before go-live.",
      },
      {
        question: "Can an AI assistant sit inside our custom ERP?",
        answer: "Yes. Executives can query margin trends, purchase delays, or inventory exceptions in plain English with permission-checked SQL/RAG layers.",
      },
      {
        question: "Do we pay per-user license fees once live?",
        answer: "Zero per-user software taxes. You pay only standard cloud hosting and optional support SLA.",
      },
      {
        question: "Can you integrate accounting packages like Xero, QuickBooks, or Sage instead of replacing them?",
        answer: "Yes — many clients use our custom operational ERP synced cleanly to Xero or QuickBooks for statutory accounting.",
      },
    ],
  },
  {
    slug: "web-app-development",
    metaTitle: "Web App Development Company | React, Next.js & TypeScript",
    metaDescription:
      "Fast, scalable B2B web applications, client portals & SaaS frontends built by our 80+ India team & UK governance. Get a free quote today.",
    h1: "Web Application Development — High-Speed Portals, Dashboards & B2B Platforms",
    eyebrow: "Service 05 — Web Applications",
    answerFirst:
      "We build fast, accessible, SEO-ready web applications, B2B customer portals, and real-time dashboards using React, Next.js, TypeScript, Node.js, and Python. Production v1 launches in 6–14 weeks from [NEED: Minimum Budget] under NDA.",
    costRange: "[NEED: e.g. $12k–$75k+ USD]",
    timelineRange: "6–14 weeks for Phase 1 launch",
    startingTeam: "1 UI/UX Designer, 2–3 Full Stack Engineers, 1 QA, 1 PM",
    idealFor: [
      "B2B brands replacing slow legacy portals or WordPress workarounds with snappy web apps",
      "Teams building multi-tenant SaaS dashboards, booking engines, or partner marketplaces",
      "Companies needing Core Web Vitals optimization alongside complex backend logic",
    ],
    deliverables: [
      "Component-driven design system and WCAG-conscious responsive UI",
      "SSR/RSC Next.js or SPA React architecture with strict TypeScript contracts",
      "Authentication (OAuth, SAML SSO, MFA), billing, notifications & analytics",
      "Cross-browser Playwright E2E coverage and global CDN edge caching",
    ],
    processSteps: [
      { stage: "01. UX Flows & Wireframes", timing: "Weeks 1–2", detail: "Core user journeys, component hierarchy, and responsive states signed off." },
      { stage: "02. Frontend & API Sprints", timing: "Weeks 3–10", detail: "Parallel UI and API development with live staging previews every sprint." },
      { stage: "03. Speed, Security & SEO Audit", timing: "Weeks 11–12", detail: "Core Web Vitals tuning, OWASP checks, and automated regression runs." },
      { stage: "04. Production Launch", timing: "Final Week", detail: "Custom domain SSL, observability, and clean codebase handover." },
    ],
    techStack: [
      { category: "Frontend", items: ["Next.js", "React 18+", "TypeScript", "Tailwind CSS", "Radix UI"] },
      { category: "APIs & Auth", items: ["Node.js", "Python / FastAPI", "PostgreSQL", "Clerk / Auth0 / JWT"] },
      { category: "Testing & Edge", items: ["Playwright", "Vitest", "Vercel / AWS CloudFront"] },
    ],
    risksAndMitigation: [
      { risk: "Slow load times hurting conversions and SEO", mitigation: "Server-side rendering, image optimization, code splitting, and LCP ≤ 2.5s verification before launch." },
      { risk: "Inconsistent mobile responsiveness across field staff", mitigation: "Mobile-first component testing on real viewport breakpoints in every QA pass." },
      { risk: "Fragile state bugs in complex multi-step forms", mitigation: "Typed schemas (Zod/TypeScript) shared end-to-end between client and backend." },
    ],
    deepOverview: [
      "Modern web applications carry business-critical commerce, bookings, analytics, and self-service workflows. Laggy interfaces or sloppy authentication directly erode customer trust and support bandwidth.",
      "Our frontend and full-stack squads engineer clean React and Next.js applications grounded in clear typography, fast server rendering, accessible markup, and reliable automated testing.",
    ],
    relatedServices: ["ui-ux-design", "saas-mvp-development", "mobile-app-development", "qa-testing"],
    relatedHire: "react-developers",
    faqs: [
      {
        question: "Do you build responsive web apps that work like native mobile experiences?",
        answer: "Yes. Every web application is responsive across phones, tablets, and desktops, with optional PWA offline/install capabilities.",
      },
      {
        question: "Can you modernize an outdated React, Angular, PHP, or .NET web app?",
        answer: "Yes. We refactor incrementally or migrate screen-by-screen while preserving live user data and URLs.",
      },
      {
        question: "How do you guarantee security in web portals?",
        answer: "We enforce parameterized queries, strict CORS/CSP headers, RBAC authorization checks server-side, and dependency scanning.",
      },
      {
        question: "Can we hire just your React/Next.js engineers to join our internal team?",
        answer: "Yes — see our Hire React Developers page to add vetted engineers directly to your sprint cadence.",
      },
      {
        question: "Do you include SEO and Core Web Vitals optimization?",
        answer: "Yes, semantic HTML, structured metadata, canonical hygiene, and fast Core Web Vitals come standard.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    metaTitle: "Mobile App Development Company | iOS, Android & Flutter",
    metaDescription:
      "Cross-platform Flutter & native iOS/Android mobile apps with offline sync & cloud backends. UK-registered, 80+ India team. Free project estimate.",
    h1: "Mobile App Development — iOS, Android & Cross-Platform Flutter Systems",
    eyebrow: "Service 06 — Mobile Apps",
    answerFirst:
      "We build consumer, field-service, healthcare, logistics, and fintech mobile apps for iOS and Android using Flutter, React Native, or native Swift/Kotlin, backed by scalable cloud APIs. Phase 1 launches in 8–16 weeks starting from [NEED: Minimum Budget].",
    costRange: "[NEED: e.g. $15k–$80k+ USD]",
    timelineRange: "8–16 weeks to App Store & Google Play release",
    startingTeam: "1 Mobile UI/UX Designer, 2 Flutter/Mobile Devs, 1 Backend Dev, 1 QA",
    idealFor: [
      "Businesses needing one shared codebase (Flutter) reaching both iOS and Android at lower cost",
      "Field-operations teams requiring offline mode, GPS tracking, camera/QR scanning, and push sync",
      "Startups & enterprises pairing sleek mobile UX with secure cloud backends and AI features",
    ],
    deliverables: [
      "iOS & Android production builds + App Store & Google Play submission management",
      "Offline-first local caching with conflict-safe background API sync",
      "Biometric auth, push notifications, analytics & crash telemetry",
      "Web admin dashboard to manage users, content, orders, and support",
    ],
    processSteps: [
      { stage: "01. Mobile UX & Device Spec", timing: "Weeks 1–2", detail: "Clickable phone prototypes, offline edge cases, and OS permission flows." },
      { stage: "02. Mobile & API Sprints", timing: "Weeks 3–11", detail: "Weekly TestFlight / Firebase App Distribution builds tested on real iOS/Android handsets." },
      { stage: "03. Performance & Store QA", timing: "Weeks 12–14", detail: "Battery, memory, network-drop testing, and Apple/Google guideline compliance checks." },
      { stage: "04. Store Release & Monitoring", timing: "Final Weeks", detail: "Rollout monitoring, crashlytics alerts, and OS update support." },
    ],
    techStack: [
      { category: "Mobile", items: ["Flutter / Dart", "React Native", "Swift", "Kotlin"] },
      { category: "Backend & Push", items: ["Node.js / Python", "Firebase FCM / APNs", "PostgreSQL / SQLite"] },
      { category: "Release & QA", items: ["Fastlane", "TestFlight", "BrowserStack / Real Device QA"] },
    ],
    risksAndMitigation: [
      { risk: "App Store / Play Store rejection delays", mitigation: "Early compliance review of privacy manifests, payment rules, and account-deletion requirements in Week 2." },
      { risk: "Broken UX in poor connectivity / warehouse zones", mitigation: "Local SQLite queue and optimistic UI sync tested under throttled 3G/offline conditions." },
      { risk: "Doubled budget maintaining two separate apps", mitigation: "Single clean Flutter codebase sharing ~90%+ UI and business logic across iOS and Android." },
    ],
    deepOverview: [
      "Mobile users abandon clunky apps in seconds. Whether empowering field technicians offline or putting subscription commerce and AI assistants in your customers' pockets, speed, polish, and reliable background sync determine adoption.",
      "SantoGe pairs native-grade Flutter mobile engineers with our backend and QA squads so App Store submissions, API integrations, push workflows, and admin dashboards ship together seamlessly.",
    ],
    relatedServices: ["web-app-development", "ui-ux-design", "qa-testing", "custom-software-development"],
    relatedHire: "flutter-developers",
    faqs: [
      {
        question: "Flutter vs Native iOS/Android — which do you recommend?",
        answer: "For 90% of B2B, SaaS, e-commerce, and field apps, Flutter delivers 60–120fps performance on both stores from one codebase at significantly lower build and maintenance cost.",
      },
      {
        question: "Do you handle Apple App Store & Google Play publishing?",
        answer: "Yes — we guide developer account setup, screenshots, privacy questionnaires, and store review fixes under your own corporate store accounts.",
      },
      {
        question: "Can the mobile app integrate Stripe, Apple Pay, Google Pay, or maps?",
        answer: "Yes, including in-app subscriptions, hardware/Bluetooth scanners, geolocation, and AI voice/chat.",
      },
      {
        question: "Will we get weekly test builds on our own phones?",
        answer: "Yes, every sprint publishes new TestFlight and Android APK builds for live team testing.",
      },
      {
        question: "Do you support ongoing iOS and Android OS updates after launch?",
        answer: "Yes, via optional Maintenance & Support SLAs as Apple and Google release yearly SDK updates.",
      },
    ],
  },
  {
    slug: "saas-mvp-development",
    metaTitle: "SaaS & MVP Development Company | Launch in 6–10 Weeks",
    metaDescription:
      "Turn your SaaS idea into a multi-tenant, billing-ready product with 80+ India engineers & UK entity. Full IP ownership. Get an MVP estimate.",
    h1: "SaaS & MVP Development — Go From Concept to Paying Customers Quickly",
    eyebrow: "Service 07 — SaaS & MVP",
    answerFirst:
      "We help funded startups and enterprise innovation teams launch multi-tenant SaaS products and focused MVPs in 6–10 weeks — including tenant isolation, Stripe billing, RBAC auth, analytics, and optional AI features — starting from [NEED: Minimum Budget].",
    costRange: "[NEED: e.g. $12k–$45k USD for Phase 1 SaaS MVP]",
    timelineRange: "6–10 weeks to paying-user beta",
    startingTeam: "1 Product Architect/UI, 2 Full Stack Devs, 1 QA, 1 PM",
    idealFor: [
      "Founders turning validated domain knowledge into a B2B SaaS platform without burning runway",
      "Companies incubating new AI-powered commercial spin-offs quickly",
      "Teams replacing fragile no-code prototypes with scalable multi-tenant code",
    ],
    deliverables: [
      "Scoped MVP feature-cut workshop keeping Week 1–10 tightly focused on Day-1 revenue features",
      "Multi-tenant SaaS architecture (organizations, invites, roles, Stripe subscriptions/usage billing)",
      "Clean onboarding flow, transactional emails, audit trails & AI workflow hooks",
      "Scalable production cloud stack ready for enterprise demos and Series A due diligence",
    ],
    processSteps: [
      { stage: "01. Scope & Revenue Focus", timing: "Week 1", detail: "Ruthlessly cut non-essential scope so v1 ships fast and proves customer willingness to pay." },
      { stage: "02. UI Kit & SaaS Spine", timing: "Weeks 2–3", detail: "Auth, multi-tenancy, billing, and clickable UI flows delivered early." },
      { stage: "03. Core Value Sprints", timing: "Weeks 4–8", detail: "Build differentiated workflows, dashboards, and AI automation with weekly founder feedback." },
      { stage: "04. Beta Launch & Telemetry", timing: "Weeks 9–10", detail: "Error tracking, product analytics, load checks, and onboarding of first customers." },
    ],
    techStack: [
      { category: "SaaS Core", items: ["Next.js", "TypeScript", "PostgreSQL (RLS)", "Prisma / Drizzle"] },
      { category: "Billing & Auth", items: ["Stripe Billing", "Clerk / Auth0", "Resend / Postmark"] },
      { category: "AI & Cloud", items: ["OpenAI / Claude / MCP", "AWS / Vercel", "PostHog / GA4"] },
    ],
    risksAndMitigation: [
      { risk: "Overbuilding unvalidated features and running out of budget", mitigation: "Week 1 MoSCoW scope workshop prioritizing only workflows that win your first 10–50 paying accounts." },
      { risk: "Cross-tenant data leaks in shared databases", mitigation: "Row-Level Security (RLS) policies + automated multi-tenant isolation integration tests." },
      { risk: "Technical debt blocking enterprise buyers later", mitigation: "Clean TypeScript/Python architecture, SOC 2-friendly audit logs, and CI/CD from Day 1." },
    ],
    deepOverview: [
      "Launching a SaaS product requires balancing two opposing pressures: shipping fast enough to win early paying customers while engineering a clean multi-tenant spine that will not collapse when your first mid-market buyer asks for SSO, audit trails, or custom roles.",
      "Our product architects and full-stack engineers have built repeatable SaaS foundations (auth, workspaces, metered Stripe billing, telemetry, and AI hooks) so sprint hours go straight into your differentiating core product.",
    ],
    relatedServices: ["web-app-development", "ai-integration", "ui-ux-design", "custom-software-development"],
    relatedHire: "dedicated-team",
    faqs: [
      {
        question: "Can you start from just a rough idea or deck without formal specs?",
        answer: "Yes. Our Business Analysts and UI/UX designers turn rough founder notes into wireframes and sprint specs in Week 1–2.",
      },
      {
        question: "Do you build multi-tenant subscriptions, trials, and team seats?",
        answer: "Yes — Stripe subscriptions, seat-based or usage-based billing, coupons, invoices, and workspace invitations come ready.",
      },
      {
        question: "Will our codebase pass investor technical due diligence?",
        answer: "Yes: clean Git history, automated tests, documented APIs, typed schemas, and zero third-party license traps.",
      },
      {
        question: "Can we start with an MVP and expand to a Dedicated Team?",
        answer: "Yes, seamless handover to the same engineers as monthly recurring revenue scales.",
      },
      {
        question: "Do you sign an NDA before seeing our startup deck?",
        answer: "Yes — check 'Send me a mutual NDA first' in our estimate form.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    metaTitle: "Cloud & DevOps Engineering Services | AWS, Azure & GCP",
    metaDescription:
      "Cloud migration, Kubernetes, Terraform IaC, CI/CD automation & 24/7 SRE monitoring from our 80+ team. Cut cloud bills & downtime. Free estimate.",
    h1: "Cloud & DevOps Engineering — Scalable Infrastructure, CI/CD & Cost Optimization",
    eyebrow: "Service 08 — Cloud & DevOps",
    answerFirst:
      "Our DevOps & Cloud engineers architect zero-downtime AWS, Azure, and GCP environments, automate CI/CD deployments, build Infrastructure-as-Code (Terraform), and cut wasted cloud spend. Audits and initial hardening start within 1–2 weeks from [NEED: Minimum Budget].",
    costRange: "[NEED: e.g. $5k–$35k USD fixed setup or ongoing SRE retainer]",
    timelineRange: "2–8 weeks for infrastructure modernization & CI/CD",
    startingTeam: "1–2 Senior DevOps / Cloud Architects + Security QA",
    idealFor: [
      "Engineering teams slowed down by manual server deploys and fragile snowflake VMs",
      "SaaS companies facing rising AWS/Azure bills or scaling bottlenecks during traffic spikes",
      "Regulated organizations preparing cloud security posture for SOC 2, ISO 27001, GDPR, or HIPAA",
    ],
    deliverables: [
      "Version-controlled Terraform / OpenTofu Infrastructure-as-Code in your Git repo",
      "Automated CI/CD pipelines with blue-green / zero-downtime rollbacks",
      "Docker & Kubernetes / ECS container orchestration with auto-scaling rules",
      "Unified logging, uptime alerting, encrypted backups & DR runbooks",
    ],
    processSteps: [
      { stage: "01. Cloud & Security Audit", timing: "Week 1", detail: "Audit IAM privileges, VPC topology, backup gaps, deploy friction, and wasted compute." },
      { stage: "02. IaC & Pipeline Build", timing: "Weeks 2–4", detail: "Codify networks, databases, secrets, and GitHub Actions/GitLab CI pipelines." },
      { stage: "03. Observability & Cutover", timing: "Weeks 5–6", detail: "Zero-downtime workload migration, alert routing, and load validation." },
      { stage: "04. FinOps & Reliability", timing: "Ongoing", detail: "Rightsizing compute, spot/savings plans, and incident response support." },
    ],
    techStack: [
      { category: "Cloud Providers", items: ["AWS", "Microsoft Azure", "Google Cloud Platform", "Cloudflare"] },
      { category: "Automation", items: ["Terraform", "Docker", "Kubernetes", "GitHub Actions", "GitLab CI"] },
      { category: "Observability", items: ["Prometheus", "Grafana", "OpenTelemetry", "Sentry"] },
    ],
    risksAndMitigation: [
      { risk: "Downtime or lost data during cloud migration", mitigation: "Parallel staging replicas, automated schema checks, and instant DNS/load-balancer rollback plans." },
      { risk: "Misconfigured public S3/database exposure", mitigation: "Private subnets, KMS encryption, least-privilege IAM, and automated security posture scanning." },
      { risk: "No one owns DevOps docs after setup", mitigation: "All infrastructure is readable Terraform in your repository with step-by-step team runbooks." },
    ],
    deepOverview: [
      "Developer productivity and customer trust rely on boring, predictable deployments. When releases require weekend maintenance windows or single-engineer manual SSH scripts, velocity stalls.",
      "SantoGe DevOps engineers turn manual cloud setups into auditable, automated Infrastructure-as-Code across AWS, Azure, and GCP — reducing deploy errors and optimizing compute bills.",
    ],
    relatedServices: ["custom-software-development", "maintenance-support", "qa-testing", "erp-development"],
    relatedHire: "dedicated-team",
    faqs: [
      {
        question: "Can you reduce our existing AWS or Azure monthly spend?",
        answer: "Yes — Week 1 FinOps audits identify idle resources, oversized RDS/EC2 tiers, nat-gateway bloat, and caching gaps.",
      },
      {
        question: "Do we keep root control of our cloud accounts?",
        answer: "Always. Everything deploys directly inside your own AWS, Azure, or GCP organization accounts.",
      },
      {
        question: "Can you migrate a legacy server setup into Docker & CI/CD?",
        answer: "Yes — we containerize monoliths or microservices without breaking live customer traffic.",
      },
      {
        question: "Do you help prepare infrastructure for SOC 2 or ISO 27001?",
        answer: "Yes, by implementing log retention, encrypted storage, MFA, least-privilege IAM, and automated vulnerability checks.",
      },
      {
        question: "Do you offer ongoing 24/7 infrastructure monitoring?",
        answer: "Yes — explore our Maintenance & Support SLA packages.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    metaTitle: "UI/UX Design Services | B2B SaaS, ERP & Mobile Product Design",
    metaDescription:
      "Research-backed UX workflows, Figma design systems & interactive prototypes built to boost B2B conversion. UK-registered, 80+ India team. Get estimate.",
    h1: "UI/UX Design Services — B2B Product Interfaces That Convert & Scale",
    eyebrow: "Service 09 — UI/UX Design",
    answerFirst:
      "Our product designers craft clear, conversion-focused interfaces, interactive Figma prototypes, and scalable component systems for SaaS platforms, ERPs, AI copilots, and mobile apps. UI/UX sprints run 2–6 weeks starting from [NEED: Minimum Budget].",
    costRange: "[NEED: e.g. $4k–$25k USD standalone UX sprint]",
    timelineRange: "2–6 weeks for UX audit, flows & Figma design system",
    startingTeam: "1 Lead Product Designer, 1 UI Systems Designer + Technical PM review",
    idealFor: [
      "Engineering-heavy companies whose complex tools confuse users or cause support tickets",
      "Founders needing interactive Figma prototypes to test buyers or raise capital before full coding",
      "SaaS teams needing a unified Figma token & React/Tailwind component library",
    ],
    deliverables: [
      "UX workflow mapping, information architecture & friction audit",
      "High-fidelity responsive UI screens across desktop, tablet & mobile",
      "Interactive clickable Figma prototypes ready for stakeholder/user validation",
      "Tokenized Design System (typography, spacing, states) engineered for React/Flutter handoff",
    ],
    processSteps: [
      { stage: "01. User & Workflow Audit", timing: "Week 1", detail: "Identify drop-offs, redundant clicks, and core buyer/operator jobs-to-be-done." },
      { stage: "02. Wireframes & Flows", timing: "Week 2", detail: "Rapid low-fidelity structures aligned with developers and BAs." },
      { stage: "03. Visual Design System", timing: "Weeks 3–4", detail: "Clean high-contrast components, micro-interactions, empty/error states." },
      { stage: "04. Dev-Ready Handoff", timing: "Final Days", detail: "Annotated Figma tokens + direct walkthrough with frontend engineers." },
    ],
    techStack: [
      { category: "Design", items: ["Figma", "Auto Layout Design Tokens", "Interactive Prototyping"] },
      { category: "Engineering Sync", items: ["Tailwind Tokens", "Radix / shadcn", "WCAG AA Accessibility"] },
    ],
    risksAndMitigation: [
      { risk: "Pretty Dribbble mockups that are impossible or slow to code", mitigation: "Designers collaborate directly with React/Flutter leads from Week 1 so every screen maps cleanly to components." },
      { risk: "Missing loading, error, and empty table states", mitigation: "Every component spec explicitly designs edge states, mobile collapses, and keyboard accessibility." },
      { risk: "Redesign breaks core power-user shortcuts", mitigation: "Stakeholder usability walkthroughs validate dense ERP/data workflows before coding starts." },
    ],
    deepOverview: [
      "B2B buyers judge engineering credibility within seconds of seeing your interface, and enterprise users abandon internal software when workflows take 12 clicks instead of 2.",
      "Because our UI/UX designers sit inside our 80-person engineering studio, prototypes aren't detached artwork — they translate smoothly into accessible React, Next.js, and Flutter code.",
    ],
    relatedServices: ["web-app-development", "mobile-app-development", "saas-mvp-development", "custom-software-development"],
    relatedHire: "react-developers",
    faqs: [
      {
        question: "Can we hire you just for UI/UX redesign before committing to development?",
        answer: "Yes. Standalone 2–6 week UX sprints deliver full editable Figma files and design systems you can take anywhere or build with our team.",
      },
      {
        question: "Do you design interfaces specifically for AI chat, agents, and human-review queues?",
        answer: "Yes — transparent citations, confidence scores, inline diffs, and approval controls.",
      },
      {
        question: "Will our design follow WCAG accessibility standards?",
        answer: "Yes, contrast ratios, focus states, and semantic hierarchy follow WCAG 2.1 AA practices.",
      },
      {
        question: "Do we get full ownership of all Figma source files?",
        answer: "Yes, 100% ownership of editable Figma files and component libraries.",
      },
      {
        question: "How fast can a UX sprint start?",
        answer: "Typically within [NEED: 3–5 business days] of discovery alignment.",
      },
    ],
  },
  {
    slug: "qa-testing",
    metaTitle: "QA & Software Testing Services | Automated & Manual QA Pods",
    metaDescription:
      "Dedicated QA engineers, Playwright/Cypress E2E automation, API load & security regression testing. UK-registered, 80+ India team. Free estimate.",
    h1: "QA & Software Testing — Ship Faster Without Production Regressions",
    eyebrow: "Service 10 — QA & Testing",
    answerFirst:
      "Protect revenue and brand trust with dedicated manual + automated QA engineers embedded in your release cycle. We build Playwright/Cypress E2E suites, API contract tests, and performance checks starting from [NEED: Minimum Budget / Hourly Rate].",
    costRange: "[NEED: e.g. Dedicated QA pods or fixed automation setup]",
    timelineRange: "2–4 weeks to establish automated critical-path coverage",
    startingTeam: "1 QA Automation Lead + 1–2 QA Engineers",
    idealFor: [
      "Growing software teams whose developers spend too much time firefighting broken releases",
      "E-commerce, SaaS, fintech & healthcare apps where checkout or workflow bugs lose money directly",
      "Organizations migrating legacy apps who need parity regression verification",
    ],
    deliverables: [
      "Maintainable Playwright / Cypress E2E suite integrated directly into CI/CD",
      "API contract, auth-boundary & edge-case automated regression suites",
      "Cross-browser & real iOS/Android manual exploratory test sign-offs",
      "Clear bug reproduction reports with video/HAR traces & load test baselines",
    ],
    processSteps: [
      { stage: "01. Critical-Path Test Plan", timing: "Week 1", detail: "Prioritize checkout, auth, billing, and high-risk business logic first." },
      { stage: "02. Automation Framework", timing: "Weeks 2–3", detail: "Deterministic CI-ready E2E & API tests running on every pull request." },
      { stage: "03. Load & Cross-Device QA", timing: "Week 4", detail: "Concurrency testing (k6) and real mobile/desktop verification." },
      { stage: "04. Continuous Release Gate", timing: "Ongoing", detail: "Zero regression ships unnoticed; weekly quality metrics." },
    ],
    techStack: [
      { category: "E2E & Mobile", items: ["Playwright", "Cypress", "Appium", "BrowserStack"] },
      { category: "API & Load", items: ["Postman / Newman", "k6 Load Testing", "OWASP ZAP"] },
    ],
    risksAndMitigation: [
      { risk: "Flaky UI tests blocking deployments unnecessarily", mitigation: "Resilient data-testid selectors, isolated test fixtures, and retry diagnostics." },
      { risk: "QA siloed too late after coding finishes", mitigation: "QA reviews acceptance criteria in Sprint Planning so bugs are prevented early." },
    ],
    deepOverview: [
      "Relying on engineers to self-test complex PRs guarantees regressions once an application passes 20–30 screens. Conversely, purely manual click-testing slows release velocity to a crawl.",
      "SantoGe pairs pragmatic exploratory testers with Playwright and API automation engineers so critical user journeys run automatically on every commit.",
    ],
    relatedServices: ["custom-software-development", "cloud-devops", "maintenance-support", "web-app-development"],
    relatedHire: "dedicated-team",
    faqs: [
      {
        question: "Can we embed SantoGe QA engineers into our existing development team?",
        answer: "Yes — our QA staff join your Slack, Jira/Linear, and GitHub CI pipelines seamlessly.",
      },
      {
        question: "Do we keep ownership of the automated Playwright/Cypress test repos?",
        answer: "Yes, 100% written directly inside your repositories.",
      },
      {
        question: "Do you test AI/LLM outputs as well as traditional UI/APIs?",
        answer: "Yes, we pair standard functional QA with automated LLM accuracy/hallucination eval harnesses.",
      },
      {
        question: "Can you audit an app built by another vendor?",
        answer: "Yes — we frequently run independent QA & code-quality audits before major launches or takeovers.",
      },
    ],
  },
  {
    slug: "maintenance-support",
    metaTitle: "Software Maintenance & 24/7 Support SLA | SantoGe",
    metaDescription:
      "Keep production web, mobile, ERP & AI systems secure and fast with SLA-backed maintenance, upgrades & bug fixes. 80+ India team, UK entity.",
    h1: "Maintenance & Support — Reliable SLA Engineering for Live Applications",
    eyebrow: "Service 11 — Maintenance & SLA Support",
    answerFirst:
      "Take over aging codebases, keep dependencies patched, monitor production uptime, and ship ongoing feature enhancements under predictable monthly retainers from our 80-person engineering team. Onboard existing apps in [NEED: 1–2 weeks].",
    costRange: "[NEED: e.g. Monthly retainer tiers based on SLA & dev hours]",
    timelineRange: "1–2 weeks structured codebase takeover & audit",
    startingTeam: "Allocated Support Lead + On-call DevOps / Full Stack Engineers",
    idealFor: [
      "Companies whose previous agency vanished or stopped supporting an essential app",
      "Organizations running mission-critical ERPs, SaaS, or mobile apps needing guaranteed SLA response",
      "Teams wanting predictable monthly capacity for security patches, OS upgrades & small features",
    ],
    deliverables: [
      "Week 1–2 codebase, dependency, database & security health audit",
      "Uptime, error telemetry (Sentry/Grafana) & automated backup verification",
      "Monthly bucket of engineering hours for enhancements, bug fixes & OS upgrades",
      "Documented incident runbooks & transparent ticket SLA reporting",
    ],
    processSteps: [
      { stage: "01. Codebase & Infra Audit", timing: "Week 1", detail: "Verify repo access, secrets, backups, CVEs, and brittle modules." },
      { stage: "02. Monitoring & Stabilization", timing: "Week 2", detail: "Add alerting, clear critical security backlogs, and establish staging parity." },
      { stage: "03. SLA Support & Enhancements", timing: "Ongoing", detail: "Respond within SLA tiers and ship monthly backlog improvements." },
    ],
    techStack: [
      { category: "Covered Stacks", items: ["React / Next.js", "Node.js", "Python / Django", "Flutter", "AWS / Azure / GCP"] },
      { category: "Monitoring", items: ["Sentry", "Grafana", "CloudWatch", "Automated Backups"] },
    ],
    risksAndMitigation: [
      { risk: "Undocumented legacy spaghetti code breaks on small edits", mitigation: "Add smoke/API tests around fragile billing or login paths before modifying live logic." },
      { risk: "Unused retainer hours or opaque billing", mitigation: "Clear monthly timesheet and PR summaries showing every resolved ticket and optimization." },
    ],
    deepOverview: [
      "Launching software is Day 1, not the finish line. Browser changes, Apple/Google mobile SDK deprecations, third-party API updates, and security CVEs silently degrade unmaintained systems until something fails during peak revenue hours.",
      "SantoGe assumes clean stewardship of your production software — stabilizing brittle code, setting up automated monitoring, and maintaining dedicated monthly bandwidth for ongoing business changes.",
    ],
    relatedServices: ["cloud-devops", "qa-testing", "custom-software-development", "erp-development"],
    relatedHire: "dedicated-team",
    faqs: [
      {
        question: "Will you take over code written by another agency or freelancer?",
        answer: "Yes. We run a 1-week codebase & infrastructure health audit first so you know exact technical risks before committing.",
      },
      {
        question: "What response SLAs do you offer?",
        answer: "Custom business-hour and P1 critical outage SLAs tuned to your country ([NEED: confirm exact SLA response minutes/hours]).",
      },
      {
        question: "Can retainer hours be used for small new features too?",
        answer: "Yes — any unused reactive maintenance capacity rolls into proactive technical debt reduction or small roadmap features.",
      },
      {
        question: "Do you handle server & database patching as well as application code?",
        answer: "Yes, full-stack application plus cloud/DevOps security updates.",
      },
    ],
  },
]

export const serviceDetailsBySlug: Record<string, ServiceDetail> = Object.fromEntries(
  serviceDetails.map((s) => [s.slug, s]),
)
