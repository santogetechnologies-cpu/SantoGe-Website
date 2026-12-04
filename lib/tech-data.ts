import type { FaqItem } from "@/lib/faq-data"

export interface TechPractice {
  slug: string
  name: string
  metaTitle: string
  metaDescription: string
  h1: string
  answerFirst: string
  bestUseCases: string[]
  architectureStandards: string[]
  relatedServiceSlug: string
  relatedHireSlug: string
  faqs: FaqItem[]
}

export const techPractices: TechPractice[] = [
  {
    slug: "nextjs-react-typescript",
    name: "Next.js, React & TypeScript",
    metaTitle: "Next.js & React Enterprise Development Agency | SantoGe",
    metaDescription:
      "Production Next.js App Router, React 18+ & strict TypeScript web portals built by 80+ India engineers under owner-led governance. Fast CWV. Free quote.",
    h1: "Next.js, React & TypeScript Development — Fast SEO-Ready B2B Platforms",
    answerFirst:
      "We architect SEO-optimized Next.js App Router applications, multi-tenant SaaS portals, and interactive dashboards in strict TypeScript — targeting LCP ≤ 2.5s, WCAG accessibility, and automated Playwright testing under 100% IP ownership.",
    bestUseCases: [
      "Multi-tenant B2B SaaS products requiring fast SSR & clean SEO landing pages",
      "Enterprise customer & vendor portals with RBAC, SSO & complex tables",
      "High-converting e-commerce storefronts and interactive cost/quote engines",
    ],
    architectureStandards: [
      "End-to-end TypeScript + Zod runtime schema validation",
      "Next.js Server Components + edge caching for sub-second TTFB",
      "Automated Playwright E2E regression tests on critical checkout/auth flows",
    ],
    relatedServiceSlug: "web-app-development",
    relatedHireSlug: "react-developers",
    faqs: [
      {
        question: "Do you migrate older React SPAs or WordPress sites to Next.js App Router?",
        answer: "Yes — we preserve live URLs, redirect structures, and metadata while cutting page bloat.",
      },
      {
        question: "Can we also hire dedicated Next.js/React engineers from your 80+ team?",
        answer: "Yes — explore our Hire React Developers page or deploy a full pod.",
      },
    ],
  },
  {
    slug: "python-fastapi-django",
    name: "Python, FastAPI & Django",
    metaTitle: "Python, FastAPI & Django Development Company | SantoGe",
    metaDescription:
      "Scalable Python backends, Django ERPs, async FastAPI AI services & ETL data pipelines from 80+ India engineers , UK & India studio. Free estimate.",
    h1: "Python, FastAPI & Django Engineering — Data Backends, ERPs & AI Systems",
    answerFirst:
      "Our Python and AI/ML engineers build high-concurrency FastAPI microservices, Django administrative ERPs, ETL pipelines, and private RAG/MCP AI endpoints tested with Pytest and strict mypy typing.",
    bestUseCases: [
      "AI-native backends orchestrating LLMs, vector databases & async workers",
      "Modular custom ERPs, accounting bridges & double-entry order ledgers",
      "Large-scale data ingestion, Apache Spark analytics & scheduled reporting",
    ],
    architectureStandards: [
      "Typed Pydantic v2 + SQLAlchemy 2.0 contracts with zero N+1 query leaks",
      "Async Celery / Redis background task queues with retry dead-letter handling",
      "Automated Pytest fixtures + Alembic reversible database migrations",
    ],
    relatedServiceSlug: "custom-software-development",
    relatedHireSlug: "python-developers",
    faqs: [
      {
        question: "FastAPI vs Django — how do you choose?",
        answer: "We use Django when rapid admin/ERP CRUD & built-in auth shine, and FastAPI for high-throughput async APIs and AI inference gateways.",
      },
    ],
  },
  {
    slug: "nodejs-nestjs-apis",
    name: "Node.js, NestJS & APIs",
    metaTitle: "Node.js & TypeScript API Development Company | SantoGe",
    metaDescription:
      "Enterprise Node.js, NestJS & GraphQL backend APIs, SaaS billing webhooks & real-time WebSockets built by 80+ India team , UK & India studio.",
    h1: "Node.js & TypeScript Backend Engineering — Resilient SaaS APIs & Integrations",
    answerFirst:
      "We engineer unified TypeScript monorepos pairing Node.js / NestJS backends with PostgreSQL, Redis, Stripe billing webhooks, and real-time WebSocket streams — eliminating frontend-backend schema drift.",
    bestUseCases: [
      "Shared TypeScript validation across web portals, mobile APIs & worker queues",
      "High-concurrency SaaS platforms with Stripe metered billing & SAML SSO",
      "Real-time collaborative dashboards, notification hubs & third-party ERP connectors",
    ],
    architectureStandards: [
      "Structured OpenTelemetry logs + idempotent Stripe/payment webhook verification",
      "PostgreSQL Prisma/Drizzle migrations with Row-Level Security (RLS) patterns",
      "Strict rate limiting, JWT/OAuth2 rotation & OWASP API hardening",
    ],
    relatedServiceSlug: "custom-software-development",
    relatedHireSlug: "nodejs-developers",
    faqs: [
      {
        question: "Can Node.js services share types directly with our Next.js frontend?",
        answer: "Yes — via Turborepo workspaces sharing Zod validation and API contracts.",
      },
    ],
  },
  {
    slug: "flutter-cross-platform-mobile",
    name: "Flutter iOS & Android",
    metaTitle: "Flutter App Development Company | iOS & Android Systems",
    metaDescription:
      "High-performance Flutter iOS & Android apps with offline SQLite sync, hardware Bluetooth/QR integration & cloud backends. UK & India studio, 80+ India team.",
    h1: "Flutter Mobile Development — Single Codebase, Native-Grade Speed",
    answerFirst:
      "Ship iOS and Android applications simultaneously from a single maintainable Flutter codebase — engineered with offline SQLite synchronization, biometric security, and automated Fastlane releases.",
    bestUseCases: [
      "Field-service, logistics, warehouse & healthcare apps needing offline reliability",
      "Consumer & B2B SaaS mobile companions syncing live with web portals",
      "Organizations cutting dual native Swift/Kotlin build & maintenance cost cleanly",
    ],
    architectureStandards: [
      "Clean Bloc / Riverpod state separation + typed API serialization",
      "Local encrypted SQLite / Drift offline caching with conflict resolution",
      "Automated CI builds distributed weekly via TestFlight & Firebase App Distribution",
    ],
    relatedServiceSlug: "mobile-app-development",
    relatedHireSlug: "flutter-developers",
    faqs: [
      {
        question: "Can Flutter connect with native iOS/Android hardware SDKs?",
        answer: "Yes — via platform channels for Bluetooth printers, barcode scanners, NFC, and biometrics.",
      },
    ],
  },
  {
    slug: "aws-azure-terraform-kubernetes",
    name: "AWS, Azure & Terraform",
    metaTitle: "AWS, Azure & Terraform DevOps Engineering | SantoGe",
    metaDescription:
      "Automate cloud deployments with Terraform IaC, Docker, Kubernetes & CI/CD while optimizing AWS/Azure bills. 80+ India team, UK & India studio.",
    h1: "AWS, Azure & Terraform Engineering — Predictable Cloud, CI/CD & Cost Control",
    answerFirst:
      "Replace fragile manual server setups with auditable Terraform Infrastructure-as-Code, container auto-scaling, automated security posture checks, and 24/7 observability inside your own AWS, Azure, or GCP accounts.",
    bestUseCases: [
      "Migrating legacy VMs into resilient ECS / Kubernetes container clusters",
      "Regional compliance pinning (London eu-west-2, Frankfurt, US East, Sydney, UAE)",
      "Cutting bloated NAT gateway, overprovisioned RDS & idle compute cloud bills",
    ],
    architectureStandards: [
      "Zero manual console clicks — 100% reproducible Terraform state in your Git repo",
      "Private VPC subnets, KMS encryption at rest, least-privilege IAM & secrets rotation",
      "Blue-green zero-downtime rollouts with automated rollback health probes",
    ],
    relatedServiceSlug: "cloud-devops",
    relatedHireSlug: "dedicated-team",
    faqs: [
      {
        question: "Do we retain full root admin ownership of AWS/Azure accounts?",
        answer: "Always. All Terraform state, billing, and cloud credentials remain inside your organization.",
      },
    ],
  },
]

export const techPracticesBySlug: Record<string, TechPractice> = Object.fromEntries(
  techPractices.map((t) => [t.slug, t]),
)
