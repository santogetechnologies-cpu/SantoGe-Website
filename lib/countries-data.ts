import type { FaqItem } from "@/lib/faq-data"

export interface CountryProfile {
  code: "uk" | "us" | "au" | "ca" | "uae" | "eu" | "eu-dach" | "eu-nordics" | "eu-benelux"
  hreflang: "en-GB" | "en-US" | "en-AU" | "en-CA" | "en-AE" | "en"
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

export const countryProfiles: Record<
  "uk" | "us" | "au" | "ca" | "uae" | "eu" | "eu-dach" | "eu-nordics" | "eu-benelux",
  CountryProfile
> = {
  uk: {
    code: "uk",
    hreflang: "en-GB",
    countryName: "United Kingdom",
    currency: "GBP (£)",
    metaTitle: "UK Bespoke Software & AI Development Company",
    metaDescription:
      "software & AI development business (UK & India) with an 80-person India delivery centre. GBP invoicing, UK GDPR ready. Get a free quote.",
    h1: "Bespoke Software & AI Engineering for UK Organisations — 80+ Engineers",
    answerFirst:
      "SantoGe Technologies operates in the UK and India, with an 80-person engineering delivery centre in India. UK organisations contract under clear English-law commercial terms in GBP (£), enjoying 5–6 hours of daily GMT/BST overlap for custom software, AI integration, and dedicated developer pods.",
    timezoneWindow: "5–6+ hours daily GMT / BST overlap (08:30–14:30 UK time)",
    complianceFocus: ["UK & India", "UK GDPR & Data Minimisation", "GBP (£) Invoicing & UK NDA"],
    localBenefits: [
      { title: "Owner Accountability", detail: "Contract seamlessly with our UK & India studio without complex cross-border vendor onboarding." },
      { title: "Morning & Early Afternoon Syncs", detail: "Standups, architecture reviews, and sprint demos fit comfortably inside London, Manchester, and Edinburgh working hours." },
      { title: "Significant Total Cost Advantage", detail: "Deliver bespoke ERPs, SaaS, and AI workflows at 40–60% lower cost than onshore UK agency day rates." },
    ],
    pricingExamples: [
      { label: "Fixed-Scope MVP / Portal", range: "£11,000 – £30,000 GBP" },
      { label: "Dedicated Full-Time Engineer", range: "£2,550 – £3,650 / mo" },
      { label: "AI Integration & RAG Workflow", range: "£9,500 – £24,000 GBP" },
    ],
    localProofSlot: "GBP Billing · Healthcare, Wholesale & SaaS Blueprints",
    faqs: [
      {
        question: "Do you have a staffed office in London, and how is SantoGe set up legally?",
        answer:
          "To be completely transparent: SantoGe operates in the UK and India. We invoice in GBP and receive payment by international bank transfer to our Indian business account, while our 80-person engineering, AI/ML, QA, UI/UX, and PM delivery centre operates in Thiruvananthapuram, India.",
      },
      {
        question: "Does your UK work follow UK GDPR and zero-retention AI hosting?",
        answer:
          "Yes — cloud resources deploy inside eu-west-2 (London) or EU regions with zero-data-retention AI endpoints and role-based access controls.",
      },
      {
        question: "Can we pay invoices in GBP (£)?",
        answer: "Yes, standard GBP invoicing, paid by international bank transfer to our Indian business account.",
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
      "Scale US product engineering & AI integration with 80+ in-house India engineers under contractual IP protection. EST/PST overlap, NDA first. Get USD quote.",
    h1: "Custom Software, AI & Dedicated Teams for US Businesses — 80+ Engineers",
    answerFirst:
      "Accelerate your US software roadmap with 80+ in-house full-stack developers, AI/ML engineers, QA, and DevOps specialists. Enjoy daily EST morning standups, USD invoicing, mutual NDA, and 100% IP assignment under owner-led governance.",
    timezoneWindow: "Daily US East Coast morning overlap (08:00–12:30 EST) + async PST handoffs",
    complianceFocus: ["SOC 2 / HIPAA-Conscious Engineering", "USD ($) Invoicing & Clean IP Chain", "Zero-Retention US VPC AI Hosting"],
    localBenefits: [
      { title: "Morning Syncs, Overnight Velocity", detail: "Review PRs at 9 AM EST that our 80-person engineering centre built while your US team slept." },
      { title: "Investor & Enterprise-Ready Codebases", detail: "Clean TypeScript/Python architecture, automated Playwright QA, and AWS/GCP Terraform built for due diligence." },
      { title: "40–60% Lower Engineering Burn", detail: "Extend Series A/B runway or modernize internal ERPs without paying Silicon Valley / New York agency retainers." },
    ],
    pricingExamples: [
      { label: "Phase 1 SaaS MVP", range: "$14,000 – $38,000 USD" },
      { label: "Dedicated Engineer", range: "$3,200 – $4,600 / mo" },
      { label: "AI Agent / RAG Pilot", range: "$12,000 – $30,000 USD" },
    ],
    localProofSlot: "US Morning EST Overlap · Overnight Sprint Velocity",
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
      "Same-day Australia collaboration with 80+ India engineers & owner-led governance. Bespoke ERP, web/mobile apps & AI in AUD. Free quote.",
    h1: "Custom Software & AI Development for Australian Teams — Same-Day Collaboration",
    answerFirst:
      "Enjoy 6+ hours of live same-day working overlap between Sydney/Melbourne/Brisbane and our 80-person India engineering hub. Australian businesses receive bespoke software, ERPs, AI copilots, and mobile apps billed cleanly in AUD (A$) under owner-led governance.",
    timezoneWindow: "6+ hours live overlap (10:30 AM – 6:00 PM AEST / AEDT)",
    complianceFocus: ["Australian Privacy Act Aligned", "Sydney AWS / Azure Hosting", "AUD (A$) Commercial Billing"],
    localBenefits: [
      { title: "Full Working-Day Collaboration", detail: "Unlike European or Americas outsourcing shops 10+ hours away, our engineers share most of your business day in real time." },
      { title: "Australian Data Sovereignty", detail: "Provision databases and private AI models strictly inside ap-southeast-2 (Sydney / Melbourne) cloud regions." },
      { title: "80+ Permanent Staff Scalability", detail: "Access Business Analysts, UI/UX, React/Flutter devs, AI engineers, and QA under one accountable roof." },
    ],
    pricingExamples: [
      { label: "Custom Portal / App MVP", range: "A$21,500 – A$58,500 AUD" },
      { label: "Dedicated Engineer Pod", range: "A$4,900 – A$7,100 / mo" },
      { label: "Custom ERP Phase 1", range: "A$43,000 – A$135,500 AUD" },
    ],
    localProofSlot: "Sydney / Melbourne AWS Residency · 6+ Hr Same-Day Overlap",
    faqs: [
      {
        question: "Can data and AI endpoints stay hosted strictly inside Australia?",
        answer: "Yes — we configure ap-southeast-2 (Sydney) or Melbourne cloud regions with zero external data transfer.",
      },
      {
        question: "Why choose SantoGe over onshore Australian agencies?",
        answer: "Same-day Slack and video responsiveness thanks to APAC proximity, at 40–60% lower engineering cost from our 80-person centre.",
      },
      {
        question: "Do we contract cleanly with AUD invoicing and full IP assignment?",
        answer: "Yes — all Australian engagements support AUD (A$) billing, Mutual NDA upfront, and 100% client Git IP ownership.",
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
      "Build bespoke web/mobile apps, ERPs & AI workflows for Canadian companies. UK & India studio, 80+ India team, CAD billing, PIPEDA aligned.",
    h1: "Custom Software, AI & Dedicated Engineering for Canadian Companies",
    answerFirst:
      "Canadian teams in Toronto, Vancouver, Montreal, and Calgary partner with our UK & India studio and 80-person engineering delivery centre in India for custom software, AI automation, and dedicated pods billed cleanly in CAD (CA$) with daily EST/PST overlap.",
    timezoneWindow: "Daily Canadian EST morning standup overlap + async Vancouver/West Coast handoffs",
    complianceFocus: ["PIPEDA & Canadian Cloud Regions", "CAD (CA$) Invoicing & NDA", "Clean Git IP Assignment"],
    localBenefits: [
      { title: "PIPEDA & Canada Central Hosting", detail: "Deploy PostgreSQL, file storage, and AI endpoints inside AWS ca-central-1 (Montreal) or Azure Canada Central." },
      { title: "Bilingual EN/FR UI Architecture Ready", detail: "Internationalized i18n React/Next.js frontends built cleanly for Canadian markets." },
      { title: "SR&ED-Friendly Documentation", detail: "Detailed Git history, Jira sprint logs, and technical architecture specs simplify Canadian audit tracking." },
    ],
    pricingExamples: [
      { label: "SaaS / Portal Phase 1", range: "CA$19,500 – CA$52,500 CAD" },
      { label: "Dedicated Full-Time Dev", range: "CA$4,400 – CA$6,350 / mo" },
      { label: "AI Integration Sprint", range: "CA$16,500 – CA$40,000 CAD" },
    ],
    localProofSlot: "PIPEDA Compliant · Canada Central AWS · Bilingual EN/FR Ready",
    faqs: [
      {
        question: "Can our application support both English and French (EN/FR)?",
        answer: "Yes — we implement typed multi-locale i18n routing and copy management natively from Sprint 1.",
      },
      {
        question: "Can hosting stay in AWS Canada (ca-central-1)?",
        answer: "Yes, full Canadian data residency support across ca-central-1 and Azure Canada Central.",
      },
      {
        question: "Are your sprint logs structured cleanly for Canadian SR&ED reviews?",
        answer: "Yes — every Sprint produces clean Git commit histories, Jira tickets, and technical architecture specs.",
      },
    ],
  },
  uae: {
    code: "uae",
    hreflang: "en-AE",
    countryName: "United Arab Emirates",
    currency: "AED / USD",
    metaTitle: "Custom Software, ERP & AI Company UAE & Dubai",
    metaDescription:
      "Bespoke ERP, AI automation & mobile/web engineering for Dubai & Abu Dhabi firms. UK & India studio, 80+ India team, full GST overlap. Free estimate.",
    h1: "Custom Software, ERP & AI Systems for UAE Enterprises — Full GST Overlap",
    answerFirst:
      "Dubai, Abu Dhabi, and Gulf enterprises partner with SantoGe's UK & India studio and 80-person India engineering hub for custom ERPs, AI customer/internal agents, multilingual EN/AR portals, and mobile apps—with virtually 100% live working-hour overlap and AED/USD invoicing.",
    timezoneWindow: "Full business-day overlap (09:00–17:30 GST / Dubai time)",
    complianceFocus: ["UAE PDPL & DIFC / ADGM Hosting Options", "RTL Arabic + English UI Architecture", "AED / USD Invoicing & UK NDA"],
    localBenefits: [
      { title: "Real-Time Dubai & Abu Dhabi Working Overlap", detail: "IST and GST sit just 1.5 hours apart, enabling instant daily Slack/Teams collaboration and rapid production releases." },
      { title: "Bilingual EN / AR & Multi-Branch ERP Depth", detail: "Right-to-left Arabic/English interfaces, multi-entity VAT-compliant ERPs, real estate, logistics, and healthcare platforms." },
      { title: "Direct Contract + 80+ India Bench", detail: "Sign predictable written agreements while deploying dedicated senior engineering squads quickly." },
    ],
    pricingExamples: [
      { label: "Phase 1 Portal / Mobile MVP", range: "AED 51,000 – 140,000 AED" },
      { label: "Custom Multi-Branch ERP", range: "AED 102,000 – 325,000 AED" },
      { label: "Dedicated Engineer Pod", range: "AED 11,800 – 16,900 / mo" },
    ],
    localProofSlot: "Full Dubai GST Working Overlap · Arabic RTL + English",
    faqs: [
      {
        question: "Do you build bilingual Arabic (RTL) and English web/mobile applications?",
        answer: "Yes — Next.js, React, and Flutter apps with native RTL layout switching, dual-language data models, and Arabic/English AI RAG support.",
      },
      {
        question: "Can data stay hosted inside AWS UAE (me-central-1 / UAE North Azure)?",
        answer: "Yes, we deploy databases and private AI workloads inside me-central-1 or UAE Central regions.",
      },
      {
        question: "How closely do UAE GST and India delivery hours align?",
        answer: "With only a 1.5-hour offset, Dubai & Abu Dhabi stakeholders get virtually full-day live engineering communication.",
      },
    ],
  },
  eu: {
    code: "eu",
    hreflang: "en",
    countryName: "Europe (EU)",
    currency: "EUR (€)",
    metaTitle: "Custom Software & GDPR-Ready AI Engineering Europe",
    metaDescription:
      "EU GDPR-conscious bespoke software, ERP modernization & AI systems built by our 80+ India engineers under owner-led governance. EUR billing, CET overlap.",
    h1: "GDPR-Ready Custom Software, AI & Dedicated Teams for European Companies",
    answerFirst:
      "European teams across Germany, Netherlands, Nordics, Ireland, and France collaborate seamlessly with our 80-person India delivery centre during CET business hours—contracting under owner-led governance with EUR (€) invoicing, EU data residency, and strict GDPR/AI Act awareness.",
    timezoneWindow: "4–5+ hours daily CET / CEST overlap (08:30–13:30 Central European Time)",
    complianceFocus: ["EU GDPR & EU AWS/Azure Data Residency", "Zero-Retention Enterprise AI Endpoints", "EUR (€) Invoicing & 100% IP Assignment"],
    localBenefits: [
      { title: "Strict EU Data Residency & Privacy", detail: "Deploy infrastructure strictly inside Frankfurt (eu-central-1), Dublin, or Amsterdam regions with DPA and PII redaction." },
      { title: "Solve European Tech Talent Shortages", detail: "Bypass 6-month senior recruiting queues in Berlin, Amsterdam, or Stockholm via our 80+ in-house engineering staff." },
      { title: "Clean UK Contracting & Transparent Sprints", detail: "Bi-weekly staging demos, Playwright test suites, and documented codebases owned 100% by your company." },
    ],
    pricingExamples: [
      { label: "Fixed-Scope SaaS / Portal MVP", range: "€13,000 – €35,000 EUR" },
      { label: "Dedicated Engineer / Pod", range: "€3,000 – €4,300 / mo" },
      { label: "AI Integration & RAG Pilot", range: "€11,000 – €28,000 EUR" },
    ],
    localProofSlot: "EU GDPR Cloud Residency · 4–5 Hr Daily CET Overlap",
    faqs: [
      {
        question: "Can all AI data processing stay inside European Union cloud regions?",
        answer: "Yes — we deploy Azure OpenAI Sweden/France/Germany or AWS Bedrock Frankfurt endpoints so zero customer prompts leave the EU.",
      },
      {
        question: "Do you support multi-language European storefronts and SaaS UIs?",
        answer: "Yes — clean typed i18n localization across EN, DE, FR, NL, ES, and Nordic locales.",
      },
      {
        question: "Can we pay in EUR (€) under a clean European/UK B2B agreement?",
        answer: "Yes — contracts are signed directly with SantoGe with standard EUR invoicing and full IP assignment.",
      },
    ],
  },
  "eu-dach": {
    code: "eu-dach",
    hreflang: "en",
    countryName: "DACH (Germany, Austria, Switzerland)",
    currency: "EUR (€) / CHF",
    metaTitle: "DACH Custom Software, DSGVO AI & ERP Partner | CET Overlap",
    metaDescription:
      "Solve Germany, Austria & Switzerland developer shortages with 80+ engineers overlapping CET hours. DSGVO/EU AI Act VPC, UK contract. Free quote.",
    h1: "DSGVO-Compliant Software, ERP & AI Delivery for DACH Companies (CET Overlap)",
    answerFirst:
      "Mittelstand manufacturers, SaaS firms, and enterprises across Germany, Austria, and Switzerland partner with SantoGe's 80-person engineering hub during daily CET overlap (08:30–13:30 CET) — pairing direct contracting with Frankfurt (eu-central-1) DSGVO & EU AI Act architecture.",
    timezoneWindow: "4–5+ hours daily CET / CEST overlap (08:30–13:30 Berlin / Zurich time)",
    complianceFocus: ["Strict DSGVO & AWS Frankfurt (eu-central-1)", "EU AI Act Citation & Audit Logs", "EUR (€) / CHF Contracting"],
    localBenefits: [
      { title: "Overcome Severe DACH Developer Scarcity", detail: "Deploy senior Python, AI/ML, Next.js, and DevOps engineers in weeks rather than fighting 9-month Berlin/Munich/Zurich hiring backlogs." },
      { title: "Legacy Mittelstand ERP & Excel Modernization", detail: "Transition outdated desktop/Access workflows cleanly onto secure browser ERPs with DE/EN UI support." },
      { title: "Strict Frankfurt VPC Data Isolation", detail: "Zero prompts or PII leave Germany/EU cloud boundaries." },
    ],
    pricingExamples: [
      { label: "DSGVO Private AI / RAG Pilot", range: "€12,000 – €30,000 EUR" },
      { label: "Dedicated Engineer (CET aligned)", range: "€3,200 – €4,500 / mo" },
      { label: "Custom Mittelstand ERP Phase 1", range: "€26,000 – €82,000 EUR" },
    ],
    localProofSlot: "Frankfurt eu-central-1 DSGVO VPC · Mittelstand ERP Depth",
    faqs: [
      {
        question: "Can data and databases be pinned strictly inside Frankfurt (eu-central-1)?",
        answer: "Yes — Terraform configs lock all RDS PostgreSQL, vector storage, and Azure/AWS Bedrock AI inference inside Germany/EU.",
      },
      {
        question: "Do your developers align meetings to CET (Central European Time)?",
        answer: "Yes — daily morning/lunch CET standups and sprint demos fit Berlin, Vienna, and Zurich working hours.",
      },
      {
        question: "How do you handle EU AI Act citations and PII redaction?",
        answer: "We implement deterministic source-chunk citations, RBAC vector filters, and automated PII stripping prior to LLM calls.",
      },
    ],
  },
  "eu-nordics": {
    code: "eu-nordics",
    hreflang: "en",
    countryName: "Nordics (Sweden, Norway, Denmark, Finland)",
    currency: "EUR (€) / SEK / NOK / DKK",
    metaTitle: "Nordic SaaS, AI & Engineering Teams | Stockholm CET Overlap",
    metaDescription:
      "Scale Nordic SaaS, fintech & AI products with 80+ English-fluent India engineers under owner-led governance. Stockholm eu-north-1 VPC, CET overlap.",
    h1: "Software, AI & Dedicated Engineering Pods for Nordic Scaleups (CET Timezone)",
    answerFirst:
      "English-first tech scaleups in Stockholm, Oslo, Copenhagen, and Helsinki extend engineering velocity by 40–60% lower cost with SantoGe's 80-person India bench—overlapping CET standups daily with AWS Stockholm (eu-north-1) residency and UK contractual clarity.",
    timezoneWindow: "4–5+ hours daily CET overlap (08:30–13:30 Stockholm / Oslo / Copenhagen time)",
    complianceFocus: ["AWS Stockholm (eu-north-1) & EU GDPR", "BankID / Vipps / Open-Banking Ready APIs", "English-First Sprint Collaboration"],
    localBenefits: [
      { title: "Zero Language Friction in English-First Orgs", detail: "Nordic tech teams already run GitHub, Jira, and standups in English — onboarding SantoGe pods feels immediate." },
      { title: "Extend Venture Runway Cleanly", detail: "Add 2–6 full-time React, Python, AI/ML, and Playwright QA specialists without local Nordic payroll bottlenecks." },
      { title: "Clean IP Ownership for Nordic Investors", detail: "Straightforward written contracts trusted by Scandinavian VC due-diligence teams." },
    ],
    pricingExamples: [
      { label: "SaaS MVP / Re-Architecture", range: "€14,000 – €36,000 EUR" },
      { label: "Dedicated Full-Stack / AI Engineer", range: "€3,100 – €4,400 / mo" },
      { label: "Automated QA & DevOps Pod", range: "€5,800 – €9,500 / mo" },
    ],
    localProofSlot: "Stockholm eu-north-1 AWS · English-First Scaleup Velocity",
    faqs: [
      {
        question: "Can you host inside AWS Stockholm (eu-north-1) for renewable/EU residency compliance?",
        answer: "Yes — full Stockholm region Terraform provisioning with automated CI/CD.",
      },
      {
        question: "How quickly can a React, Python, or AI engineer join our Nordic Slack?",
        answer: "Pre-vetted engineers from our 80+ permanent staff can start onboarding within days under Mutual NDA.",
      },
      {
        question: "Are contracts investor-friendly for Stockholm/Oslo/Copenhagen venture diligence?",
        answer: "Yes — written contracts with clean Day-1 IP ownership satisfy Nordic institutional VCs.",
      },
    ],
  },
  "eu-benelux": {
    code: "eu-benelux",
    hreflang: "en",
    countryName: "Benelux (Netherlands, Belgium, Luxembourg)",
    currency: "EUR (€)",
    metaTitle: "Benelux Software, Logistics ERP & AI Engineers",
    metaDescription:
      "Bespoke wholesale ERPs, EDI integrations, multilingual NL/FR/EN portals & GDPR AI for Amsterdam, Rotterdam & Brussels firms. Get EUR quote.",
    h1: "Software, Logistics ERP & Multilingual AI Systems for Benelux (CET Overlap)",
    answerFirst:
      "Amsterdam scaleups, Rotterdam port/logistics operators, and Brussels B2B enterprises partner with SantoGe for custom wholesale ERPs, EDI middleware, multilingual NL/FR/EN web apps, and GDPR-compliant AI during daily CET hours.",
    timezoneWindow: "4–5+ hours daily CET overlap (08:30–13:30 Amsterdam / Brussels time)",
    complianceFocus: ["NL / FR / EN Multilingual UIs", "EU GDPR & Dutch/EU Cloud Hosting", "Logistics EDI & Xero/Exact Integrations"],
    localBenefits: [
      { title: "Port, Wholesale & Multi-Currency ERP Depth", detail: "Automate purchase orders, warehouse scanning, customs CSV/EDI feeds, and B2B client self-ordering." },
      { title: "Solve Amsterdam / Brussels Tech Hiring Bottlenecks", detail: "Access 80+ permanent engineers, BAs, UI/UX, and QA without multi-month recruiting fees." },
      { title: "Fast Bi-Weekly Staging Visibility", detail: "Inspect working software live every two weeks during CET collaboration hours." },
    ],
    pricingExamples: [
      { label: "B2B Portal / ERP Middleware", range: "€18,000 – €48,000 EUR" },
      { label: "Dedicated Engineering Pod", range: "€3,000 – €4,300 / dev / mo" },
      { label: "Private GDPR RAG Assistant", range: "€11,500 – €28,000 EUR" },
    ],
    localProofSlot: "Amsterdam / Rotterdam Logistics EDI · NL / FR / EN Portals",
    faqs: [
      {
        question: "Can you integrate Belgian/Dutch accounting or logistics EDI feeds?",
        answer: "Yes — clean webhook, REST, SFTP, and EDIFACT-to-JSON API middleware pipelines.",
      },
      {
        question: "Do your interfaces support multi-locale NL, FR & EN switching?",
        answer: "Yes — clean Next.js/React internationalization alongside localized tax/VAT formatting.",
      },
      {
        question: "How do Dutch and Belgian logistics teams manage sprint visibility?",
        answer: "Bi-weekly live CET staging demos, direct GitHub pull-request visibility, and automated Playwright test reports.",
      },
    ],
  },
}
