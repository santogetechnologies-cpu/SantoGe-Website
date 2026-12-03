import type { FaqItem } from "@/lib/faq-data"

export interface ComparePageData {
  slug: string
  metaTitle: string
  metaDescription: string
  h1: string
  optionA: string
  optionB: string
  answerFirst: string
  rows: { metric: string; valA: string; valB: string }[]
  chooseAWhen: string[]
  chooseBWhen: string[]
  recommendedHref: string
  recommendedLabel: string
  faqs: FaqItem[]
}

export const compareData: ComparePageData[] = [
  {
    slug: "custom-software-vs-off-the-shelf",
    metaTitle: "Custom Software vs Off-the-Shelf SaaS (2027 CTO Guide)",
    metaDescription:
      "Compare 3-year TCO, per-seat fees, workflow speed & AI ownership between bespoke software & off-the-shelf SaaS. 80+ engineers. Free audit.",
    h1: "Custom Software vs Off-the-Shelf SaaS — 3-Year TCO & Workflow Comparison",
    optionA: "Bespoke Software (SantoGe)",
    optionB: "Off-the-Shelf SaaS Tools",
    answerFirst:
      "Off-the-shelf SaaS wins for commodity back-office jobs (payroll, basic CRM) under 20 seats. Custom software wins decisively once per-user subscriptions cross $25k–$60k/yr, teams rely on manual CSV bridges, or proprietary operations create your margin advantage.",
    rows: [
      { metric: "3-Year Licensing Cost", valA: "Zero per-seat fee; own 100% of IP", valB: "Recurring per-seat increases every renewal" },
      { metric: "Workflow Fit", valA: "Built directly around your rules & approvals", valB: "Team forced into rigid vendor templates" },
      { metric: "Data & Private AI Control", valA: "Full PostgreSQL + private VPC RAG/MCP ready", valB: "Locked inside vendor API rate limits" },
      { metric: "Upfront Time to Value", valA: "6–14 weeks Phase 1 build", valB: "Days to configure, months to integrate properly" },
    ],
    chooseAWhen: [
      "Annual software seats + Zapier/consultant glue cost $30k+ per year",
      "You need vendor/customer portals without paying extra per external login",
      "Proprietary pricing, routing, compliance, or AI logic drives competitive differentiation",
    ],
    chooseBWhen: [
      "Standard email marketing, basic HR payroll, or generic 5-person bookkeeping",
      "Workflow matches 95%+ of the off-the-shelf tool cleanly out of the box",
    ],
    recommendedHref: "/services/custom-software-development",
    recommendedLabel: "Explore Custom Software",
    faqs: [
      {
        question: "Can we combine both (keep Xero/Salesforce and build custom modules around them)?",
        answer: "Yes — hybrid API integration is often the highest-ROI choice.",
      },
      {
        question: "What does a custom Phase 1 build cost?",
        answer: "Use our interactive Cost Estimator or request an exact scope breakdown under NDA.",
      },
    ],
  },
  {
    slug: "dedicated-team-vs-fixed-price",
    metaTitle: "Dedicated Team vs Fixed-Price Development | Which Wins?",
    metaDescription:
      "Compare scope flexibility, speed, QA coverage & cost between Fixed-Price builds and Dedicated 80+ India Engineering Pods. Free consultation.",
    h1: "Dedicated Team vs Fixed-Price Contracts — Buyer Decision Matrix",
    optionA: "Dedicated Engineering Team",
    optionB: "Fixed-Price Milestone Build",
    answerFirst:
      "Choose Fixed-Price when scoping a bounded 6–10 week Phase 1 MVP or standalone integration. Choose a Dedicated Engineering Team from our 80+ bench when evolving SaaS, custom ERPs, or multi-quarter AI roadmaps where priorities shift with real customer feedback.",
    rows: [
      { metric: "Requirement Changes", valA: "Instant reprioritization every sprint at zero fee", valB: "Requires formal Change Request repricing" },
      { metric: "Speed to Start", valA: "Rapid candidate shortlist & kickoff", valB: "1–3 weeks discovery spec lock first" },
      { metric: "Budget Predictability", valA: "Fixed monthly burn per pod", valB: "Locked total milestone contract" },
      { metric: "Best Lifecycle Fit", valA: "Post-MVP growth, ERP phases, ongoing SaaS", valB: "Well-defined v1 MVP or UI sprint" },
    ],
    chooseAWhen: [
      "Product priorities evolve weekly based on customer interviews",
      "You want direct Slack/Jira collaboration with dedicated AI, QA & Full Stack staff",
    ],
    chooseBWhen: [
      "Board/procurement requires a single upfront total ceiling for a clear v1 launch",
      "Integrations and UI wireframes are largely known upfront",
    ],
    recommendedHref: "/hire-developers/dedicated-team",
    recommendedLabel: "Explore Dedicated Pods",
    faqs: [
      {
        question: "Can we start Fixed-Price for MVP then convert to a Dedicated Team?",
        answer: "Yes — most UK and US clients follow that exact path with zero team handover friction.",
      },
    ],
  },
  {
    slug: "uk-registered-india-delivery-vs-onshore-agency",
    metaTitle: "UK-Registered India Hub vs Onshore US/UK Agencies",
    metaDescription:
      "Compare rates, UK legal entity IP protection, communication & engineering depth of SantoGe vs costly US/UK agencies. Get quote.",
    h1: "UK-Registered India Delivery Centre vs Onshore US / UK Agencies",
    optionA: "SantoGe (UK-Registered + 80 India Staff)",
    optionB: "Purely Onshore US / UK Agency",
    answerFirst:
      "Pairing UK-registered contractual IP protection and western-aligned PM governance with an 80-person in-house engineering centre in India cuts engineering outlay by 40–60% vs London or New York agencies without sacrificing senior architecture or live timezone overlap.",
    rows: [
      { metric: "Legal & IP Contracting", valA: "UK-registered entity + mutual NDA + 100% IP", valB: "Local contract (UK/US)" },
      { metric: "Effective Senior Pod Cost", valA: "40–60% lower total outlay", valB: "$150–$240/hr blended agency fees" },
      { metric: "Cross-Disciplinary Depth", valA: "80+ permanent staff (Devs, AI/ML, QA, DevOps, PM)", valB: "Often small boutique teams outsourcing overflow" },
      { metric: "Daily Collaboration", valA: "4–6+ hrs daily overlap UK/EU/AU + EST morning", valB: "Full local hours" },
    ],
    chooseAWhen: [
      "You want senior full-stack + AI/ML depth at realistic growth-stage capital efficiency",
      "You require clean UK legal contracting rather than chasing individual offshore freelancers",
    ],
    chooseBWhen: [
      "Government security mandates strictly onshore-only personnel inside classified facilities",
    ],
    recommendedHref: "/how-we-work",
    recommendedLabel: "See How We Deliver",
    faqs: [
      {
        question: "Does SantoGe outsource work to third-party subcontractors?",
        answer: "No — delivery comes from our permanent 80-person staff in Thiruvananthapuram, India.",
      },
    ],
  },
  {
    slug: "flutter-vs-react-native-b2b-apps",
    metaTitle: "Flutter vs React Native for B2B Mobile Apps (2027)",
    metaDescription:
      "Technical comparison of Flutter vs React Native for enterprise field apps, offline SQLite sync, UI polish & TCO. Get a mobile estimate.",
    h1: "Flutter vs React Native for Enterprise & SaaS Mobile Apps",
    optionA: "Flutter (Dart)",
    optionB: "React Native (TypeScript)",
    answerFirst:
      "We build production apps in both, recommending Flutter when teams prioritize rock-solid UI consistency, 60–120fps animations, and offline-heavy field workflows, and React Native when an existing large React web team shares heavy business logic packages directly.",
    rows: [
      { metric: "UI Rendering Consistency", valA: "Own Impeller/Skia engine; identical iOS/Android pixels", valB: "Native bridge views; occasional OS-update drift" },
      { metric: "Offline / Field Hardware", valA: "Strong typed Dart isolates + Drift/SQLite sync", valB: "Mature ecosystem; requires careful bridge tuning" },
      { metric: "Web Team Code Sharing", valA: "Separate Dart language vs React web", valB: "Shares TypeScript validation & hooks with Next.js" },
    ],
    chooseAWhen: [
      "High UI smoothness, complex custom charts/forms, or offline logistics/medical tablet workflows",
    ],
    chooseBWhen: [
      "Existing internal JavaScript engineers will co-maintain mobile alongside an existing React web monorepo",
    ],
    recommendedHref: "/services/mobile-app-development",
    recommendedLabel: "Mobile App Development",
    faqs: [
      {
        question: "Can we hire dedicated Flutter developers directly from SantoGe?",
        answer: "Yes — visit our Hire Flutter Developers page for rates and vetting standards.",
      },
    ],
  },
  {
    slug: "internal-ai-rag-vs-public-chatgpt",
    metaTitle: "Private Enterprise RAG vs Public ChatGPT for Teams",
    metaDescription:
      "Why enterprises choose VPC-hosted private RAG + MCP over public AI seats: zero training retention, ACL permissions & exact citations.",
    h1: "Private Enterprise RAG & MCP Agents vs Public ChatGPT Team Seats",
    optionA: "Private RAG + MCP (Custom Built)",
    optionB: "Public ChatGPT / Generic SaaS Seats",
    answerFirst:
      "Generic public AI seats help individuals draft emails, but fail enterprise automation because they lack live read/write links to your ERP/SQL databases, ignore user-level document ACLs, and charge escalating per-employee monthly fees.",
    rows: [
      { metric: "Per-Seat Scaling Cost", valA: "Usage-based tokens; share with unlimited staff/customers", valB: "$25–$60/user/mo forever" },
      { metric: "ERP / CRM Tool Execution", valA: "Direct MCP / API workflow read & verified draft writes", valB: "Manual copy-paste between browser tabs" },
      { metric: "Role Permission Privacy", valA: "Strict SQL/Vector ACL enforcement before LLM sees context", valB: "Users risk uploading confidential files manually" },
    ],
    chooseAWhen: [
      "Staff or customers need answers grounded directly in live databases, ERPs, and confidential SOPs",
    ],
    chooseBWhen: [
      "Ad-hoc general brainstorming, marketing copywriting, or casual individual productivity",
    ],
    recommendedHref: "/solutions/enterprise-rag-knowledge-systems",
    recommendedLabel: "Explore Private Enterprise RAG",
    faqs: [
      {
        question: "How fast can a Private RAG pilot go live?",
        answer: "Typically 4–8 weeks including document connectors, ACL permissions, and accuracy evaluations.",
      },
    ],
  },
  {
    slug: "toptal-vs-bairesdev-vs-santoge",
    metaTitle: "Toptal vs BairesDev vs SantoGe: 2026 Pricing & Delivery",
    metaDescription:
      "Honest 2026 comparison of Toptal, BairesDev & SantoGe Technologies across monthly USD engineering cost, QA inclusion, IP rights & timezone overlap.",
    h1: "Toptal vs. BairesDev vs. SantoGe Technologies: 2026 Honest Buyer Comparison",
    optionA: "SantoGe (UK Entity + 80+ India Hub)",
    optionB: "Toptal / BairesDev Marketplaces & Nearshore",
    answerFirst:
      "Toptal works best when you have internal tech leads and only need one solo contractor within 48 hours at $14k–$25k/mo. BairesDev serves large Fortune enterprises wanting Latin America timezone parity at $8k–$16k/mo per developer. SantoGe pairs UK corporate IP protection with 80+ permanent in-house devs, QA, and AI engineers at $3,200–$4,600/mo.",
    rows: [
      { metric: "Senior Developer Monthly Rate (USD)", valA: "$3,200 – $4,600 / mo USD", valB: "Toptal: ~$14k–$25k/mo | BairesDev: ~$8.5k–$15k/mo" },
      { metric: "Team Structure & Continuity", valA: "Permanent in-house devs + peer QA + PM included", valB: "Individual freelancers (Toptal) or multi-account contractors" },
      { metric: "Legal Contracting & IP", valA: "UK-registered contract + mutual NDA + Day-1 Git IP", valB: "US platform terms + marketplace fees" },
      { metric: "Timezone Alignment", valA: "4+h EST / 5.5h UK / 7.5h UAE live overlap", valB: "Full US workday overlap (Latin America / US)" },
    ],
    chooseAWhen: [
      "You want fixed-scope accountability or a permanent cross-functional squad at 50–70% lower burn",
      "You need AI/RAG, custom ERP, and Playwright QA delivered inside one cohesive engineering house",
    ],
    chooseBWhen: [
      "You already employ senior tech leads internally and strictly require 100% same-hour PST solo staff augmentation with uncapped budget",
    ],
    recommendedHref: "/us/hire-react-nextjs-developers",
    recommendedLabel: "Explore US-Overlap Engineering Pods",
    faqs: [
      {
        question: "Why is SantoGe roughly 50–70% lower cost than Toptal or US onshore nearshore firms?",
        answer: "We employ 80+ full-time engineers directly at our India delivery center without freelance marketplace broker fees or layers of commissioned US middlemen.",
      },
    ],
  },
  {
    slug: "top-custom-software-companies-austin-2026",
    metaTitle: "Custom Software Delivery Models in Austin TX (2026 Guide)",
    metaDescription:
      "Compare Austin onshore boutique agencies, Toptal freelancers & UK-governed SantoGe squads for SaaS, ERP & AI software builds in Texas.",
    h1: "Top Custom Software Delivery Approaches in Austin, TX (2026 Comparison)",
    optionA: "Hybrid UK/India Specialist Pod (SantoGe)",
    optionB: "Austin Onshore Boutique Agencies",
    answerFirst:
      "Austin founders and mid-market CTOs typically choose among three routes: Austin boutique agencies ($150–$225/hr, great for in-person discovery workshops), senior freelance marketplaces, or UK-governed permanent offshore engineering studios like SantoGe ($3,200–$4,600/mo with Texas CST morning standups).",
    rows: [
      { metric: "Phase 1 SaaS MVP Budget", valA: "$14,000 – $38,000 USD", valB: "$65,000 – $180,000 USD at local Austin retainers" },
      { metric: "Austin CST Timezone Collaboration", valA: "Live morning CST syncs + overnight shipping", valB: "Full Austin CST office hours" },
      { metric: "AI & Automated QA Depth", valA: "Included AI/RAG specialists + Playwright E2E CI", valB: "Often billed as separate senior specialist add-ons" },
    ],
    chooseAWhen: [
      "Austin seed/Series A startup or Texas mid-market operator maximizing runway & delivery speed",
    ],
    chooseBWhen: [
      "Enterprise initiative requiring weekly physical on-site boardroom presence in downtown Austin",
    ],
    recommendedHref: "/us/austin-hub",
    recommendedLabel: "Explore Austin TX Engineering Hub",
    faqs: [
      {
        question: "Do Austin clients own 100% of their IP under SantoGe contracts?",
        answer: "Yes — all commits write directly to your Texas company GitHub repo under mutual NDA and UK/US IP assignment.",
      },
    ],
  },
  {
    slug: "top-fintech-software-agencies-uk-uae-2026",
    metaTitle: "UK & UAE FinTech Software Agency Comparison (2026)",
    metaDescription:
      "Compare FCA UK and DIFC Dubai fintech delivery options across GBP/AED cost, cloud sovereignty (eu-west-2 / me-central-1) & compliance.",
    h1: "Regulated FinTech Engineering Models for UK (FCA) & UAE (DIFC) Firms (2026)",
    optionA: "SantoGe Regulated Pods (London + UAE Cloud)",
    optionB: "Domestic Tier-1 London / Dubai Consultancies",
    answerFirst:
      "Regulated UK (FCA/GDPR) and Dubai/Abu Dhabi (DIFC/ADGM) fintech teams often stall on £900+/day London or AED 650/hr Dubai agency retainers. SantoGe pairs UK corporate governance with dedicated AI, Open Banking, and ledger engineering deployed inside AWS London (eu-west-2) or UAE (me-central-1).",
    rows: [
      { metric: "GBP / AED Monthly Engineer Equivalent", valA: "£2,550–£3,650 / mo · AED 11,800–16,900 / mo", valB: "£8,500–£14,000 / mo · AED 28,000–45,000 / mo" },
      { metric: "Timezone Overlap", valA: "5.5+h UK GMT · 7.5+h UAE GST daily overlap", valB: "Standard domestic business hours" },
      { metric: "Residency & Audit Logs", valA: "AWS eu-west-2 London / me-central-1 UAE VPC", valB: "Custom configured per SOW" },
    ],
    chooseAWhen: [
      "Fintech scaleups and DIFC/FCA innovators shipping fast compliant platforms with strong capital discipline",
    ],
    chooseBWhen: [
      "Legacy Tier-1 banks mandating exclusively badged onshore staff inside physical bank premises",
    ],
    recommendedHref: "/ae/difc-fintech-app-development",
    recommendedLabel: "Explore UAE & UK FinTech Engineering",
    faqs: [
      {
        question: "Can contracts be billed cleanly in GBP (£) or AED?",
        answer: "Yes — UK firms contract in GBP under English law, and UAE clients contract in AED or USD with full mutual NDA.",
      },
    ],
  },
]

export const compareBySlug: Record<string, ComparePageData> = Object.fromEntries(compareData.map((c) => [c.slug, c]))
