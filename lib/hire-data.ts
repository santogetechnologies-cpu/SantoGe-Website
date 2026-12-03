import type { FaqItem } from "@/lib/faq-data"

export interface HireRoleDetail {
  slug: string
  metaTitle: string
  metaDescription: string
  h1: string
  roleName: string
  answerFirst: string
  onboardingTime: string
  trialNote: string
  benchAvailability: string
  rates: { level: string; experience: string; monthlyRange: string; hourlyRange: string }[]
  skillsMatrix: { domain: string; skills: string[] }[]
  vettingProcess: { step: string; detail: string }[]
  relatedService: string
  faqs: FaqItem[]
}

export const hireRoles: HireRoleDetail[] = [
  {
    slug: "ai-ml-engineers",
    metaTitle: "Hire AI & ML Engineers | LLM, RAG & Agent Developers",
    metaDescription:
      "Hire vetted AI/ML engineers from our 80+ India team with UK contract protection. LLMs, MCP agents, RAG & PyTorch. Request profiles & rates.",
    h1: "Hire AI & ML Engineers — Dedicated LLM, RAG & Predictive ML Specialists",
    roleName: "AI & ML Engineers",
    answerFirst:
      "Scale your product roadmap with full-time AI/ML engineers experienced in Python, PyTorch, LLM evaluation harnesses, RAG vector architectures, and MCP tool integration. Backed by our UK-registered entity and 80-person India engineering hub.",
    onboardingTime: "Rapid shortlist & direct technical interviews",
    trialNote: "Flexible monthly allocation under UK NDA",
    benchAvailability: "Dedicated AI/ML Engineers + Senior AI Architects",
    rates: [
      { level: "Mid-Level AI/ML", experience: "2–4 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Senior AI/ML", experience: "5–7 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Lead AI Architect", experience: "8+ yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time / Fractional" },
    ],
    skillsMatrix: [
      { domain: "LLMs & Agent Frameworks", skills: ["OpenAI / Claude / Gemini", "MCP Servers", "LangGraph", "Eval Harnesses"] },
      { domain: "Retrieval & Vector DBs", skills: ["pgvector", "Qdrant", "Pinecone", "Hybrid Search & Chunking"] },
      { domain: "ML & Deep Learning", skills: ["Python", "PyTorch", "TensorFlow", "XGBoost", "FastAPI"] },
    ],
    vettingProcess: [
      { step: "01. Applied Architecture & Math Screen", detail: "Tests embeddings, precision/recall diagnostics, and real data hygiene." },
      { step: "02. Production LLM Evaluation Build", detail: "Candidate builds grounded RAG/agent endpoints with latency and cost controls." },
      { step: "03. Security & Privacy Review", detail: "PII redaction, zero-retention deployment, and RBAC retrieval authorization checks." },
      { step: "04. English & Stakeholder Interview", detail: "Client interviews directly with UK/US/AU/EU communication clarity verified." },
    ],
    relatedService: "custom-ai-development",
    faqs: [
      {
        question: "Do we keep 100% IP of prompts, fine-tuned weights, and Python code?",
        answer: "Yes. Every script, pipeline, and repository commit created by our AI engineers is 100% yours under mutual NDA.",
      },
      {
        question: "Can your AI engineers work directly inside our AWS or Azure VPC?",
        answer: "Yes — they follow your IAM, VPN, and enterprise LLM zero-data-retention policies.",
      },
      {
        question: "How do they differ from Upwork/Fiverr AI freelancers?",
        answer: "They are permanent employees in our 80-person India centre backed by senior peer code review, QA, and UK corporate accountability.",
      },
      {
        question: "Can we interview candidates before committing?",
        answer: "Yes — you review resumes and conduct live technical interviews before onboarding.",
      },
    ],
  },
  {
    slug: "python-developers",
    metaTitle: "Hire Python Developers | FastAPI, Django & Data Engineering",
    metaDescription:
      "Hire dedicated Python developers for backends, ETL pipelines, ERP logic & AI APIs. UK-registered, 80+ India team. Get rates & profiles today.",
    h1: "Hire Python Developers — FastAPI, Django, Backend APIs & Data Pipelines",
    roleName: "Python Developers",
    answerFirst:
      "Embed full-time Python engineers from our 80-person delivery hub for high-throughput FastAPI/Django APIs, SaaS multi-tenant logic, ETL data workflows, and AI service backends. Contract cleanly with our UK-registered entity.",
    onboardingTime: "Rapid shortlist & direct technical interviews",
    trialNote: "Flexible monthly allocation under UK NDA",
    benchAvailability: "Mid, Senior & Lead Python Engineers",
    rates: [
      { level: "Mid-Level Python", experience: "2–4 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Senior Python", experience: "5–7 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Principal Python", experience: "8+ yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time / Advisory" },
    ],
    skillsMatrix: [
      { domain: "Web & Async APIs", skills: ["FastAPI", "Django", "SQLAlchemy", "Pydantic", "Celery / Redis"] },
      { domain: "Data & Integrations", skills: ["PostgreSQL", "Pandas", "Apache Spark", "REST / GraphQL / Webhooks"] },
      { domain: "Quality & Cloud", skills: ["Pytest", "Docker", "AWS Lambda / ECS", "Type Hints (mypy)"] },
    ],
    vettingProcess: [
      { step: "01. Concurrency & SQL Optimization Screen", detail: "Evaluates async architecture, query indexing, and transaction safety." },
      { step: "02. Clean API & Pytest Assessment", detail: "Production-grade Pydantic schemas, error handling, and unit coverage." },
      { step: "03. Security & Code Review", detail: "OWASP checks, secrets management, and peer review standards." },
      { step: "04. Client Live Sync Interview", detail: "Verify exact stack match and UK/US/AU communication fit." },
    ],
    relatedService: "custom-software-development",
    faqs: [
      {
        question: "Can Python developers join our Slack, Jira, and GitHub standups directly?",
        answer: "Yes — they integrate into your tools and overlap UK, US, AU, CA, UAE, and EU hours.",
      },
      {
        question: "Do they write automated tests?",
        answer: "Yes — Pytest coverage, strict linting, and typing are mandatory across our delivery team.",
      },
      {
        question: "What if we also need frontend React or DevOps skills alongside Python?",
        answer: "We can pair Python developers with part-time QA, UI/UX, React, or DevOps specialists inside our 80+ bench.",
      },
    ],
  },
  {
    slug: "react-developers",
    metaTitle: "Hire React & Next.js Developers | TypeScript UI Experts",
    metaDescription:
      "Hire vetted React & Next.js developers from our 80+ India team with UK corporate governance. Fast Core Web Vitals & clean TypeScript. Get rates.",
    h1: "Hire React & Next.js Developers — Fast, Type-Safe Web Applications",
    roleName: "React & Next.js Developers",
    answerFirst:
      "Add experienced React, Next.js, and TypeScript engineers from our 80-person permanent staff to accelerate your customer portal, SaaS dashboard, or e-commerce frontend while maintaining strict accessibility and Core Web Vitals.",
    onboardingTime: "Rapid shortlist & direct technical interviews",
    trialNote: "Flexible monthly allocation under UK NDA",
    benchAvailability: "Mid, Senior & Lead Frontend Engineers",
    rates: [
      { level: "Mid-Level React", experience: "2–4 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Senior React / Next.js", experience: "5–7 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Frontend Architect", experience: "8+ yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time / Advisory" },
    ],
    skillsMatrix: [
      { domain: "Core Frontend", skills: ["React 18+", "Next.js App Router", "TypeScript", "Tailwind CSS"] },
      { domain: "State & Testing", skills: ["TanStack Query", "Zustand / Redux", "Playwright", "Vitest"] },
      { domain: "Performance & SEO", skills: ["Core Web Vitals", "WCAG Accessibility", "SSR / ISR", "Figma Design Systems"] },
    ],
    vettingProcess: [
      { step: "01. Component Architecture & Type Safety Test", detail: "Strict TypeScript contracts, accessibility semantics, and state discipline." },
      { step: "02. Performance & Core Web Vitals Review", detail: "LCP, INP, CLS optimization and clean bundle hygiene." },
      { step: "03. Figma-to-Code Fidelity Check", detail: "Pixel precision across mobile and desktop breakpoints." },
      { step: "04. Direct Client Interview", detail: "Meet shortlisted engineers before starting." },
    ],
    relatedService: "web-app-development",
    faqs: [
      {
        question: "Do your React developers specialize in Next.js App Router and SSR?",
        answer: "Yes — server components, streaming SSR, SEO metadata, and fast API route integrations are core daily skills.",
      },
      {
        question: "Can they translate our existing Figma files into a Tailwind/shadcn component library?",
        answer: "Yes — clean tokenized components with Storybook/Playwright tests.",
      },
      {
        question: "Can I scale from 1 React developer to a full pod later?",
        answer: "Yes — smoothly add backend, QA, or AI/ML engineers from our 80+ team at any sprint boundary.",
      },
    ],
  },
  {
    slug: "nodejs-developers",
    metaTitle: "Hire Node.js Developers | TypeScript APIs & Microservices",
    metaDescription:
      "Hire full-time Node.js & TypeScript backend engineers from our 80+ India delivery centre. UK-registered contract, 100% IP ownership. Request rates.",
    h1: "Hire Node.js Developers — Scalable TypeScript Backends & API Integrations",
    roleName: "Node.js Developers",
    answerFirst:
      "Hire dedicated Node.js and TypeScript backend engineers to build high-concurrency REST/GraphQL APIs, real-time WebSocket engines, SaaS billing pipelines, and ERP connectors backed by our UK-registered governance.",
    onboardingTime: "Rapid shortlist & direct technical interviews",
    trialNote: "Flexible monthly allocation under UK NDA",
    benchAvailability: "Mid, Senior & Lead Node.js Engineers",
    rates: [
      { level: "Mid-Level Node.js", experience: "2–4 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Senior Node.js / TS", experience: "5–7 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Lead Systems Architect", experience: "8+ yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time / Advisory" },
    ],
    skillsMatrix: [
      { domain: "Backend & APIs", skills: ["Node.js", "TypeScript", "NestJS / Express / Fastify", "GraphQL / WebSockets"] },
      { domain: "Databases & Queues", skills: ["PostgreSQL", "Prisma / Drizzle", "MongoDB", "Redis / BullMQ"] },
      { domain: "Cloud & Auth", skills: ["Stripe / Adyen", "OAuth2 / SAML", "AWS ECS / Lambda", "Docker"] },
    ],
    vettingProcess: [
      { step: "01. Event-Loop & Concurrency Evaluation", detail: "Tests queue workers, idempotency, caching, and backpressure handling." },
      { step: "02. Database Schema & Query Tuning", detail: "PostgreSQL migrations, transactions, and zero-N+1 query discipline." },
      { step: "03. Security & Auth Standards", detail: "JWT/SSO best practices, webhook signature verification, rate limits." },
      { step: "04. Client Stakeholder Interview", detail: "Direct technical screen with your engineering lead." },
    ],
    relatedService: "custom-software-development",
    faqs: [
      {
        question: "Do your Node.js engineers also work across Full Stack TypeScript (Next.js + Node)?",
        answer: "Yes — many are fluent across Next.js frontend and NestJS/Node backend monorepos (Turborepo).",
      },
      {
        question: "Can they integrate third-party billing, CRMs, or webhook providers safely?",
        answer: "Yes, with idempotent retries, dead-letter queues, and structured OpenTelemetry logging.",
      },
    ],
  },
  {
    slug: "flutter-developers",
    metaTitle: "Hire Flutter Developers | Cross-Platform iOS & Android",
    metaDescription:
      "Hire vetted Flutter engineers to build iOS & Android apps from one codebase. UK-registered, 80+ India team, NDA protection. Request profiles.",
    h1: "Hire Flutter Developers — One Codebase for Fast iOS & Android Releases",
    roleName: "Flutter Developers",
    answerFirst:
      "Accelerate mobile delivery by hiring dedicated Flutter engineers from our 80-person studio — building native-feeling iOS and Android apps with offline sync, push notifications, and clean state management at up to half the dual-team cost.",
    onboardingTime: "Rapid shortlist & direct technical interviews",
    trialNote: "Flexible monthly allocation under UK NDA",
    benchAvailability: "Mid & Senior Flutter Engineers",
    rates: [
      { level: "Mid-Level Flutter", experience: "2–4 yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
      { level: "Senior Flutter Lead", experience: "5+ yrs", monthlyRange: "Request Rate Card", hourlyRange: "Full-Time Pod" },
    ],
    skillsMatrix: [
      { domain: "Mobile & State", skills: ["Flutter / Dart", "Riverpod / Bloc", "Native Channels (Swift/Kotlin)"] },
      { domain: "Data & Offline", skills: ["SQLite / Drift", "Firebase FCM", "REST / GraphQL", "Biometric Auth"] },
      { domain: "Release", skills: ["Fastlane", "App Store Connect", "Google Play Console", "Widget/Integration QA"] },
    ],
    vettingProcess: [
      { step: "01. Smooth 60/120fps Rendering Test", detail: "Animation smoothness, memory profiling, and offline caching checks." },
      { step: "02. Clean State & Native Bridge Code", detail: "Maintainable Bloc/Riverpod layers and iOS/Android permissions." },
      { step: "03. Store Submission Readiness", detail: "Proven App Store and Play Store publishing track record." },
      { step: "04. Client Interview", detail: "Speak directly with assigned Flutter developers before onboarding." },
    ],
    relatedService: "mobile-app-development",
    faqs: [
      {
        question: "Can your Flutter developers maintain or rescue an existing Flutter app?",
        answer: "Yes — we audit state management, upgrade outdated Dart/Gradle SDKs, and stabilize releases quickly.",
      },
      {
        question: "Do they handle native iOS/Android plugins (camera, Bluetooth, payments)?",
        answer: "Yes, including custom platform channels when hardware SDKs require Swift or Kotlin bridging.",
      },
    ],
  },
  {
    slug: "dedicated-team",
    metaTitle: "Hire Dedicated Development Team | 80+ India Engineers",
    metaDescription:
      "Deploy a cross-functional software & AI pod (Devs, AI/ML, QA, UI/UX, PM, BA, DevOps) from our 80-person India centre under UK contract.",
    h1: "Hire a Dedicated Development Team — Complete Cross-Functional Engineering Pods",
    roleName: "Dedicated Engineering Teams",
    answerFirst:
      "Spin up a complete, self-managed product squad — Full Stack, AI/ML, QA, UI/UX, PM, BA, and DevOps — directly from our 80-person India delivery centre under UK-registered contractual protection, mutual NDA, and 100% IP ownership.",
    onboardingTime: "Structured pod kickoff inside 1–2 weeks",
    trialNote: "Elastic sprint capacity scaling",
    benchAvailability: "80-Person Full-Time Organization Across All Disciplines",
    rates: [
      { level: "Starter Pod (2 Devs + shared QA/PM)", experience: "Agile Launch", monthlyRange: "Request Pod Rate", hourlyRange: "Blended Pod" },
      { level: "Scale Pod (4 Devs + AI + QA + PM + UI)", experience: "Full Velocity", monthlyRange: "Request Pod Rate", hourlyRange: "Blended Pod" },
      { level: "Enterprise Squad (8+ multi-role)", experience: "Multi-Track ERP/AI", monthlyRange: "Custom Architecture Quote", hourlyRange: "Blended Pod" },
    ],
    skillsMatrix: [
      { domain: "Engineering & AI", skills: ["React / Next.js", "Python / Node.js", "AI / ML / MCP", "Flutter"] },
      { domain: "Quality & Infra", skills: ["Business Analysts", "Project Managers", "UI/UX Designers", "Playwright QA", "AWS/Azure DevOps"] },
    ],
    vettingProcess: [
      { step: "01. Scope & Role Mix Calibration", detail: "Select optimal mix of Frontend, Backend, AI/ML, QA, and PM bandwidth." },
      { step: "02. Team Assembly from 80+ In-House Pool", detail: "Assign specialists who have already shipped production sprints together." },
      { step: "03. Governance & Overlap Setup", detail: "Shared Jira/Linear, GitHub repos, Slack channels, and overlapping standups." },
      { step: "04. Elastic Scaling", detail: "Scale specialists up or down cleanly as roadmap phases shift." },
    ],
    relatedService: "custom-software-development",
    faqs: [
      {
        question: "How is a SantoGe Dedicated Team better than hiring 5 separate freelancers?",
        answer: "Our 80 staff already work together under unified QA, security, BA, PM, and DevOps leadership — zero hiring overhead or coordinator bottlenecks on your founders.",
      },
      {
        question: "Do we control the roadmap and sprint priorities?",
        answer: "Yes — your Product Owner sets priorities; our PM & Tech Lead manage daily execution, PR reviews, and QA velocity.",
      },
    ],
  },
]

export const hireRolesBySlug: Record<string, HireRoleDetail> = Object.fromEntries(hireRoles.map((r) => [r.slug, r]))
