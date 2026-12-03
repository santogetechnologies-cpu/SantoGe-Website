import type { FaqItem } from "@/lib/faq-data"

export interface CountryProfile {
  code: "uk" | "us" | "au" | "ca"
  hreflang: "en-GB" | "en-US" | "en-AU" | "en-CA"
  countryName: string
  currency: string
  metaTitle: string
  metaDescription: string
  h1: string
  answerFirst: string
  timezoneWindow: string
  complianceFocus: string[]
  localBenefits: { title: string; detail: string }[]
  pricingExamples: { label: string; range: string }[]
  localProofSlot: string
  faqs: FaqItem[]
}

export const countryProfiles: Record<"uk" | "us" | "au" | "ca", CountryProfile> = {
  uk: {
    code: "uk",
    hreflang: "en-GB",
    countryName: "United Kingdom",
    currency: "GBP (£)",
    metaTitle: "UK Bespoke Software & AI Development Company | SantoGe",
    metaDescription:
      "UK-registered software & AI development company with an 80-person India delivery centre. GBP invoicing, UK GDPR ready. Get a free quote.",
    h1: "Bespoke Software & AI Engineering for UK Organisations — 80+ Engineers",
    answerFirst:
      "SantoGe Technologies is UK-registered with an 80-person engineering delivery centre in India. UK organisations contract under clear English-law commercial terms in GBP (£), enjoying 5–6 hours of daily GMT/BST overlap for custom software, AI integration, and dedicated developer pods.",
    timezoneWindow: "5–6+ hours daily GMT / BST overlap (08:30–14:30 UK time)",
    complianceFocus: ["UK-Registered Company Governance", "UK GDPR & Data Minimisation", "GBP (£) Invoicing & UK NDA"],
    localBenefits: [
      { title: "UK Entity Accountability", detail: "Contract seamlessly with our UK-registered entity without complex cross-border vendor onboarding." },
      { title: "Morning & Early Afternoon Syncs", detail: "Standups, architecture reviews, and sprint demos fit comfortably inside London, Manchester, and Edinburgh working hours." },
      { title: "Significant Total Cost Advantage", detail: "Deliver bespoke ERPs, SaaS, and AI workflows at 40–60% lower cost than onshore UK agency day rates." },
    ],
    pricingExamples: [
      { label: "Fixed-Scope MVP / Portal", range: "[NEED: e.g. From £10,000 GBP]" },
      { label: "Dedicated Full-Time Engineer", range: "[NEED: e.g. From £X,XXX / mo GBP]" },
      { label: "AI Integration & RAG Workflow", range: "[NEED: e.g. From £8,000 GBP]" },
    ],
    localProofSlot: "[NEED: 1–2 UK client examples or anonymised London/Manchester/Birmingham builds]",
    faqs: [
      {
        question: "Do you have a staffed office in London or a UK-registered corporate structure?",
        answer:
          "To be completely transparent: SantoGe is UK-registered for seamless UK contracting and GBP billing, while our 80-person engineering, AI/ML, QA, UI/UX, and PM delivery centre operates in Thiruvananthapuram, India.",
      },
      {
        question: "Does your UK work follow UK GDPR and zero-retention AI hosting?",
        answer:
          "Yes — cloud resources deploy inside eu-west-2 (London) or EU regions with zero-data-retention AI endpoints and role-based access controls.",
      },
      {
        question: "Can we pay invoices in GBP (£)?",
        answer: "Yes, standard GBP invoicing via UK-registered billing terms.",
      },
    ],
  },
  us: {
    code: "us",
    hreflang: "en-US",
    countryName: "United States",
    currency: "USD ($)",
    metaTitle: "US Custom Software & AI Development Partner | 80+ Team",
    metaDescription:
      "Scale US product engineering & AI integration with 80+ in-house India engineers under UK entity protection. EST/PST overlap, NDA first. Get USD quote.",
    h1: "Custom Software, AI & Dedicated Teams for US Businesses — 80+ Engineers",
    answerFirst:
      "Accelerate your US software roadmap with 80+ in-house full-stack developers, AI/ML engineers, QA, and DevOps specialists. Fixed-scope MVPs start from [NEED: Minimum Budget USD] with EST morning standups, USD invoicing, mutual NDA, and 100% IP assignment.",
    timezoneWindow: "Daily US East Coast morning overlap (08:00–12:30 EST) + async PST handoffs",
    complianceFocus: ["SOC 2 / HIPAA-Conscious Engineering", "USD ($) Invoicing & Clean IP Chain", "Zero-Retention US VPC AI Hosting"],
    localBenefits: [
      { title: "Morning Syncs, Overnight Velocity", detail: "Review PRs at 9 AM EST that our 80-person engineering centre built while your US team slept." },
      { title: "Investor & Enterprise-Ready Codebases", detail: "Clean TypeScript/Python architecture, automated Playwright QA, and AWS/GCP Terraform built for due diligence." },
      { title: "40–60% Lower Engineering Burn", detail: "Extend Series A/B runway or modernize internal ERPs without paying Silicon Valley / New York agency retainers." },
    ],
    pricingExamples: [
      { label: "Phase 1 SaaS MVP", range: "[NEED: e.g. From $12,000 USD]" },
      { label: "Dedicated Engineer", range: "[NEED: e.g. From $X,XXX / mo USD]" },
      { label: "AI Agent / RAG Pilot", range: "[NEED: e.g. From $10,000 USD]" },
    ],
    localProofSlot: "[NEED: Verified US client examples (New York, Texas, California, etc.)]",
    faqs: [
      {
        question: "How do timezones work for US East and West Coast teams?",
        answer:
          "Our PMs and Tech Leads run live overlapping sprint meetings between 8:00 AM and 12:30 PM EST daily, while full engineering teams ship overnight so new builds sit ready each US morning.",
      },
      {
        question: "Can you deploy into our AWS us-east-1 / us-west-2 VPC under BAA / strict NDA?",
        answer: "Yes — all cloud infrastructure deploys cleanly inside your own US AWS, Azure, or GCP accounts.",
      },
      {
        question: "Can we start with one senior pod before scaling?",
        answer: "Yes — launch with a 2–3 engineer pod or pilot sprint and expand smoothly from our 80+ bench.",
      },
    ],
  },
  au: {
    code: "au",
    hreflang: "en-AU",
    countryName: "Australia",
    currency: "AUD (A$)",
    metaTitle: "Custom Software & AI Company Australia | 6+ Hr Overlap",
    metaDescription:
      "Same-day Australia collaboration with 80+ India engineers & UK entity governance. Bespoke ERP, web/mobile apps & AI in AUD. Free quote.",
    h1: "Custom Software & AI Development for Australian Teams — Same-Day Collaboration",
    answerFirst:
      "Enjoy 6+ hours of live same-day working overlap between Sydney/Melbourne/Brisbane and our 80-person India engineering hub. Australian businesses receive bespoke software, ERPs, AI copilots, and mobile apps billed cleanly in AUD (A$) under UK-registered governance.",
    timezoneWindow: "6+ hours live overlap (10:30 AM – 6:00 PM AEST / AEDT)",
    complianceFocus: ["Australian Privacy Act Aligned", "Sydney AWS / Azure Hosting", "AUD (A$) Commercial Billing"],
    localBenefits: [
      { title: "Full Working-Day Collaboration", detail: "Unlike European or Americas outsourcing shops 10+ hours away, our engineers share most of your business day in real time." },
      { title: "Australian Data Sovereignty", detail: "Provision databases and private AI models strictly inside ap-southeast-2 (Sydney / Melbourne) cloud regions." },
      { title: "80+ Permanent Staff Scalability", detail: "Access Business Analysts, UI/UX, React/Flutter devs, AI engineers, and QA under one accountable roof." },
    ],
    pricingExamples: [
      { label: "Custom Portal / App MVP", range: "[NEED: e.g. From A$18,000 AUD]" },
      { label: "Dedicated Engineer Pod", range: "[NEED: e.g. From A$X,XXX / mo AUD]" },
      { label: "Custom ERP Phase 1", range: "[NEED: e.g. From A$40,000 AUD]" },
    ],
    localProofSlot: "[NEED: Verified Australian client builds (Sydney, Melbourne, Brisbane, Perth)]",
    faqs: [
      {
        question: "Can data and AI endpoints stay hosted strictly inside Australia?",
        answer: "Yes — we configure ap-southeast-2 (Sydney) or Melbourne cloud regions with zero external data transfer.",
      },
      {
        question: "Why choose SantoGe over onshore Australian agencies?",
        answer: "Same-day Slack and video responsiveness thanks to APAC proximity, at 40–60% lower engineering cost from our 80-person centre.",
      },
    ],
  },
  ca: {
    code: "ca",
    hreflang: "en-CA",
    countryName: "Canada",
    currency: "CAD (CA$)",
    metaTitle: "Custom Software & AI Development Canada | 80+ Engineers",
    metaDescription:
      "Build bespoke web/mobile apps, ERPs & AI workflows for Canadian companies. UK-registered, 80+ India team, CAD billing, PIPEDA aligned.",
    h1: "Custom Software, AI & Dedicated Engineering for Canadian Companies",
    answerFirst:
      "Canadian teams in Toronto, Vancouver, Montreal, and Calgary partner with our UK-registered entity and 80-person engineering delivery centre in India for custom software, AI automation, and dedicated pods billed cleanly in CAD (CA$) with daily EST/PST overlap.",
    timezoneWindow: "Daily Canadian EST morning standup overlap + async Vancouver/West Coast handoffs",
    complianceFocus: ["PIPEDA & Canadian Cloud Regions", "CAD (CA$) Invoicing & NDA", "Clean Git IP Assignment"],
    localBenefits: [
      { title: "PIPEDA & Canada Central Hosting", detail: "Deploy PostgreSQL, file storage, and AI endpoints inside AWS ca-central-1 (Montreal) or Azure Canada Central." },
      { title: "Bilingual EN/FR UI Architecture Ready", detail: "Internationalized i18n React/Next.js frontends built cleanly for Canadian markets." },
      { title: "SR&ED-Friendly Documentation", detail: "Detailed Git history, Jira sprint logs, and technical architecture specs simplify Canadian audit tracking." },
    ],
    pricingExamples: [
      { label: "SaaS / Portal Phase 1", range: "[NEED: e.g. From CA$16,000 CAD]" },
      { label: "Dedicated Full-Time Dev", range: "[NEED: e.g. From CA$X,XXX / mo]" },
      { label: "AI Integration Sprint", range: "[NEED: e.g. From CA$13,000 CAD]" },
    ],
    localProofSlot: "[NEED: Verified Canadian client projects]",
    faqs: [
      {
        question: "Can our application support both English and French (EN/FR)?",
        answer: "Yes — we implement typed multi-locale i18n routing and copy management natively from Sprint 1.",
      },
      {
        question: "Can hosting stay in AWS Canada (ca-central-1)?",
        answer: "Yes, full Canadian data residency support.",
      },
    ],
  },
}
