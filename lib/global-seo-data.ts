import type { FaqItem } from "@/lib/faq-data"
import { getAllUsPages } from "@/lib/us-programmatic-data"
import { clip, clipSentence, midSentence } from "@/lib/text"

export type CountryCode = "us" | "uk" | "ae" | "ca" | "au"

export interface CountryConfig {
  code: CountryCode
  name: string
  shortName: string
  hreflang: "en-US" | "en-GB" | "en-AE" | "en-CA" | "en-AU"
  ogLocale: string
  currencyCode: "USD" | "GBP" | "AED" | "CAD" | "AUD"
  currencySymbol: string
  rateMultiplier: number
  timezoneLabel: string
  timezoneIana: string
  overlapWindow: string
  cloudRegion: string
  legalFraming: string
  complianceBodies: string[]
  salaryBenchmark: {
    role: string
    localOnshoreAnnual: string
    localMonthlyApprox: string
    santogeMonthly: string
    savingsPercent: string
  }[]
  envPhoneKey: string
  cities: {
    key: string
    name: string
    region: string
    sectors: string
    pain: string
  }[]
}

export interface CountryProgrammaticPage {
  country: CountryCode
  slug: string
  matrix: "flagship" | "compliance-industry" | "migration-rescue" | "cost-pricing" | "city-hub"
  badge: string
  metaTitle: string
  metaDescription: string
  h1: string
  answerFirst: string
  priceRangeLocal: string
  minNumericPrice: number
  maxNumericPrice: number
  timeline: string
  localComplianceLaws: string[]
  pricingRows: { tier: string; scope: string; localCost: string; duration: string }[]
  painPoints: string[]
  deliverables: string[]
  caseBlueprint: {
    title: string
    problem: string
    architecture: string
    stack: string[]
  }
  relatedSlugs: string[]
  faqs: FaqItem[]
}

export const COUNTRY_CONFIGS: Record<CountryCode, CountryConfig> = {
  us: {
    code: "us",
    name: "United States",
    shortName: "US",
    hreflang: "en-US",
    ogLocale: "en_US",
    currencyCode: "USD",
    currencySymbol: "$",
    rateMultiplier: 1.0,
    timezoneLabel: "EST / CST / PST",
    timezoneIana: "America/New_York",
    overlapWindow: "08:00 AM – 12:30 PM EST daily live sprint overlap + overnight delivery",
    cloudRegion: "AWS us-east-1 (N. Virginia) / us-west-2 (Oregon) / Azure East US",
    legalFraming: "UK & India studio contracting cleanly in USD with 100% US corporate IP assignment & mutual NDA.",
    complianceBodies: ["HIPAA / HITECH (BAA VPC)", "FINRA / SEC Rule 17a-4", "SOC 2 Type II Controls", "CCPA / CPRA Privacy"],
    salaryBenchmark: [
      { role: "Senior Full-Stack Engineer (React / Node / Python)", localOnshoreAnnual: "$148,000 – $188,000/yr + benefits", localMonthlyApprox: "$14,500 – $18,000/mo", santogeMonthly: "$3,200 – $4,100/mo", savingsPercent: "65–75% lower" },
      { role: "Senior AI / ML & RAG Engineer", localOnshoreAnnual: "$175,000 – $225,000/yr + equity", localMonthlyApprox: "$16,800 – $21,500/mo", santogeMonthly: "$3,800 – $4,600/mo", savingsPercent: "68–78% lower" },
      { role: "ERP / .NET / Cloud Modernization Architect", localOnshoreAnnual: "$160,000 – $205,000/yr", localMonthlyApprox: "$15,200 – $19,500/mo", santogeMonthly: "$3,600 – $4,500/mo", savingsPercent: "65–74% lower" },
    ],
    envPhoneKey: "US",
    cities: [
      { key: "austin", name: "Austin", region: "TX", sectors: "B2B SaaS, AI startups & energy-tech", pain: "Senior developer hiring cycles in Austin stretch 4+ months while local agencies bill coastal retainers." },
      { key: "denver", name: "Denver", region: "CO", sectors: "ClimateTech, aerospace tooling & outdoor commerce", pain: "Front Range product teams need reliable SOC 2-ready velocity without subcontracted agencies." },
      { key: "raleigh", name: "Raleigh", region: "NC", sectors: "Research Triangle healthtech, biotech & clinical SaaS", pain: "Scarcity of engineers fluent in both HIPAA HL7/FHIR pipelines and modern React/Python stacks." },
      { key: "tampa", name: "Tampa", region: "FL", sectors: "Healthcare operators, cybersecurity & logistics", pain: "Tampa mid-market teams outgrow brittle Excel ops and need integrated web + AI systems fast." },
      { key: "phoenix", name: "Phoenix", region: "AZ", sectors: "Manufacturing, distribution ERP & PropTech", pain: "Industrial operators across Greater Phoenix outgrow desktop ERPs and multi-tab inventory spreadsheets." },
      { key: "charlotte", name: "Charlotte", region: "NC", sectors: "FinTech, banking compliance & enterprise logistics", pain: "Tier-1 IT vendors stall urgent fintech compliance and core API modernization for quarters." },
      { key: "salt-lake-city", name: "Salt Lake City", region: "UT", sectors: "Silicon Slopes SaaS, fintech billing & data platforms", pain: "Capital-efficient SaaS teams need automated Playwright QA and multi-tenant isolation early." },
      { key: "nashville", name: "Nashville", region: "TN", sectors: "Healthcare networks, clinic ops & B2B logistics", pain: "Multi-state clinic platforms struggle with disconnected EHR portals and manual triage." },
      { key: "columbus", name: "Columbus", region: "OH", sectors: "Retail distribution, insurtech & industrial .NET ops", pain: "Aging .NET/SQL monoliths block automation without zero-downtime Azure migration skills." },
      { key: "indianapolis", name: "Indianapolis", region: "IN", sectors: "Life sciences, SaaS marketing tech & fleet ops", pain: "Quarterly capital budgets require transparent fixed milestones rather than open-ended agency billing." },
    ],
  },
  uk: {
    code: "uk",
    name: "United Kingdom",
    shortName: "UK",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    currencyCode: "GBP",
    currencySymbol: "£",
    rateMultiplier: 0.79,
    timezoneLabel: "GMT / BST",
    timezoneIana: "Europe/London",
    overlapWindow: "08:30 AM – 02:30 PM GMT/BST daily UK office overlap (5.5+ hrs)",
    cloudRegion: "AWS eu-west-2 (London) / Azure UK South (London)",
    legalFraming: "Direct contracting in GBP (£), paired with 80+ permanent engineers in India.",
    complianceBodies: ["UK GDPR & ICO Data Protection", "FCA Operational Resilience & FinTech Rules", "NHS DTAC / DSPT Clinical Assurance", "UK Cyber Essentials Plus Aligned VPC"],
    salaryBenchmark: [
      { role: "Senior Full-Stack Engineer (TypeScript / Python)", localOnshoreAnnual: "£75,000 – £102,000/yr + Employer NI", localMonthlyApprox: "£7,600 – £10,200/mo", santogeMonthly: "£2,550 – £3,250/mo", savingsPercent: "58–68% lower" },
      { role: "Senior AI / ML & Private RAG Engineer", localOnshoreAnnual: "£90,000 – £125,000/yr + NI/Pension", localMonthlyApprox: "£9,000 – £12,400/mo", santogeMonthly: "£3,000 – £3,650/mo", savingsPercent: "62–70% lower" },
      { role: "UK ERP & Cloud Modernization Architect", localOnshoreAnnual: "£85,000 – £115,000/yr", localMonthlyApprox: "£8,500 – £11,400/mo", santogeMonthly: "£2,850 – £3,550/mo", savingsPercent: "60–69% lower" },
    ],
    envPhoneKey: "UK",
    cities: [
      { key: "manchester", name: "Manchester", region: "Greater Manchester", sectors: "Healthtech, e-commerce, media SaaS & B2B fintech", pain: "Manchester scaleups face escalating onshore contractor day rates (£550–£750/day) slowing roadmap delivery." },
      { key: "birmingham", name: "Birmingham", region: "West Midlands", sectors: "Manufacturing ERP, automotive supply chain & fintech", pain: "Midlands manufacturers struggle to modernize legacy PHP/.NET inventory systems into real-time cloud ERPs." },
      { key: "leeds", name: "Leeds", region: "West Yorkshire", sectors: "FCA financial services, health-analytics & legal tech", pain: "Northern digital hubs need regulated GDPR/FCA architecture without London agency overheads." },
      { key: "bristol", name: "Bristol", region: "South West", sectors: "Deep tech, clean energy SaaS & engineering software", pain: "Boutique Bristol agencies lack integrated AI/ML, QA automation, and DevOps under one roof." },
      { key: "edinburgh", name: "Edinburgh", region: "Scotland", sectors: "Asset management fintech, insurtech & university spinouts", pain: "Financial and regulated Scottish institutions require strict eu-west-2 residency and clean IP governance." },
      { key: "glasgow", name: "Glasgow", region: "Scotland", sectors: "Maritime logistics, energy engineering & B2B software", pain: "Industrial operators rely on aging bespoke desktops unusable for mobile inspectors." },
      { key: "sheffield", name: "Sheffield", region: "South Yorkshire", sectors: "Advanced manufacturing, precision ERP & health SaaS", pain: "High-tolerance fabricators lose quoting margin to slow Excel bill-of-materials processes." },
      { key: "cambridge", name: "Cambridge", region: "Cambridgeshire", sectors: "Biotech, life-science SaaS & applied AI labs", pain: "Venture-backed Cambridge ventures need rapid full-stack execution alongside PhD core R&D." },
      { key: "newcastle", name: "Newcastle", region: "Tyne & Wear", sectors: "GovTech adjacent SaaS, fintech ops & retail tech", pain: "Local recruiting pools cannot scale 4–6 senior engineers within a 2-week sprint kickoff." },
      { key: "belfast", name: "Belfast", region: "Northern Ireland", sectors: "RegTech, cybersecurity SaaS & legal operations", pain: "High international demand for Belfast engineers pushes local product squads toward long hiring freezes." },
    ],
  },
  ae: {
    code: "ae",
    name: "United Arab Emirates",
    shortName: "UAE",
    hreflang: "en-AE",
    ogLocale: "en_AE",
    currencyCode: "AED",
    currencySymbol: "AED ",
    rateMultiplier: 3.67,
    timezoneLabel: "GST (Gulf Standard Time)",
    timezoneIana: "Asia/Dubai",
    overlapWindow: "09:00 AM – 04:30 PM GST full working-day overlap (+1.5h difference with India)",
    cloudRegion: "AWS me-central-1 (UAE) / Azure UAE North (Dubai)",
    legalFraming: "UK & India studio billing in AED or USD with mutual NDA & 100% UAE client IP assignment.",
    complianceBodies: ["DIFC Data Protection Law", "ADGM Data Protection Regulations", "UAE Federal PDPL (Data Sovereignty)", "VARA / CBUAE FinTech Security Standards"],
    salaryBenchmark: [
      { role: "Senior Full-Stack Engineer (Next.js / Python / Flutter)", localOnshoreAnnual: "AED 240,000 – 360,000/yr + visa/housing", localMonthlyApprox: "AED 24,000 – 34,000/mo", santogeMonthly: "AED 11,800 – 15,000/mo", savingsPercent: "50–60% lower" },
      { role: "Senior AI / Arabic-English RAG & Agents Engineer", localOnshoreAnnual: "AED 300,000 – 440,000/yr + sponsorship", localMonthlyApprox: "AED 29,000 – 40,000/mo", santogeMonthly: "AED 13,900 – 16,900/mo", savingsPercent: "52–58% lower" },
      { role: "UAE Enterprise ERP & Cloud Integration Lead", localOnshoreAnnual: "AED 275,000 – 400,000/yr", localMonthlyApprox: "AED 27,000 – 37,000/mo", santogeMonthly: "AED 13,200 – 16,500/mo", savingsPercent: "51–56% lower" },
    ],
    envPhoneKey: "AE",
    cities: [
      { key: "dubai", name: "Dubai (DIFC & DMCC)", region: "Dubai", sectors: "Real estate CRMs, DIFC FinTech, luxury e-commerce & AI portals", pain: "Dubai agencies quote slow 6-month timelines while relying heavily on fragmented freelance outsourcing." },
      { key: "abu-dhabi", name: "Abu Dhabi (ADGM)", region: "Abu Dhabi", sectors: "ADGM fintech, sovereign-grade cloud AI, energy & healthcare", pain: "Abu Dhabi enterprises require local me-central-1 sovereignty and ADGM-grade access security." },
      { key: "sharjah", name: "Sharjah", region: "Sharjah", sectors: "Industrial manufacturing ERP, edtech, trading & logistics", pain: "Trading and factory groups across Sharjah still coordinate stock via WhatsApp and legacy spreadsheets." },
      { key: "dubai-silicon-oasis", name: "Dubai Silicon Oasis", region: "Dubai", sectors: "B2B SaaS startups, PropTech & AI product studios", pain: "Seed/Series A founders inside DSO need fast MVP engineering without burning capital on local visas." },
      { key: "jebel-ali", name: "Jebel Ali (JAFZA)", region: "Dubai", sectors: "Port logistics, wholesale B2B distribution & customs ERP", pain: "High-volume import/export distributors lack unified ERP middleware across warehouses and drivers." },
      { key: "ras-al-khaimah", name: "Ras Al Khaimah", region: "RAK", sectors: "Industrial fabrication, hospitality portals & RAK DAO startups", pain: "Regional hospitality and industrial firms need bilingual EN/AR apps tailored for field operations." },
      { key: "ajman", name: "Ajman", region: "Ajman", sectors: "SME commerce, real estate management & trading software", pain: "Growing SMEs need affordable fixed-scope web portals and Zoho/Odoo/custom ERP bridges." },
      { key: "al-ain", name: "Al Ain", region: "Abu Dhabi", sectors: "AgriTech, private healthcare clinics & education systems", pain: "Clinics and regional campuses need clean Arabic RTL mobile/web patient and student workflows." },
    ],
  },
  ca: {
    code: "ca",
    name: "Canada",
    shortName: "CA",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    currencyCode: "CAD",
    currencySymbol: "CA$",
    rateMultiplier: 1.38,
    timezoneLabel: "EST / MST / PST (Canada)",
    timezoneIana: "America/Toronto",
    overlapWindow: "08:00 AM – 12:30 PM Toronto EST daily live overlap + overnight builds",
    cloudRegion: "AWS ca-central-1 (Montreal) / ca-west-1 (Calgary) / Azure Canada Central",
    legalFraming: "UK & India studio billing transparently in CAD with 100% Canadian IP ownership & NDA.",
    complianceBodies: ["PIPEDA Federal Privacy Compliance", "Quebec Law 25 Bilingual Governance", "Ontario PHIPA Healthcare Controls", "OSFI B-13 Financial Technology Resilience"],
    salaryBenchmark: [
      { role: "Senior Full-Stack Engineer (React / Node / Python)", localOnshoreAnnual: "CA$140,000 – CA$180,000/yr + benefits", localMonthlyApprox: "CA$13,500 – CA$17,200/mo", santogeMonthly: "CA$4,400 – CA$5,650/mo", savingsPercent: "62–70% lower" },
      { role: "Senior AI / ML & Private LLM Engineer", localOnshoreAnnual: "CA$165,000 – CA$215,000/yr", localMonthlyApprox: "CA$15,800 – CA$20,500/mo", santogeMonthly: "CA$5,200 – CA$6,350/mo", savingsPercent: "63–69% lower" },
      { role: "Canadian ERP & Cloud Migration Architect", localOnshoreAnnual: "CA$155,000 – CA$195,000/yr", localMonthlyApprox: "CA$14,800 – CA$18,500/mo", santogeMonthly: "CA$4,950 – CA$6,200/mo", savingsPercent: "62–68% lower" },
    ],
    envPhoneKey: "CA",
    cities: [
      { key: "calgary", name: "Calgary", region: "AB", sectors: "Energy-tech, industrial field ops ERP, fintech & SaaS", pain: "Calgary operators need offline-ready field apps and custom ERPs connecting remote sites cleanly." },
      { key: "ottawa", name: "Ottawa", region: "ON", sectors: "GovTech-ready B2B SaaS, cybersecurity, telecom & cloud", pain: "Ottawa enterprises struggle with slow security clearance hiring while product backlogs pile up." },
      { key: "waterloo", name: "Waterloo", region: "ON", sectors: "Deep-tech SaaS, AI tooling & venture-backed software", pain: "High US remote competition drains senior Kitchener-Waterloo full-stack and ML talent." },
      { key: "edmonton", name: "Edmonton", region: "AB", sectors: "Applied AI labs, healthcare portals & heavy logistics ERP", pain: "Strong AI research rarely ships rapidly to production without experienced web, QA, and DevOps pods." },
      { key: "montreal", name: "Montreal", region: "QC", sectors: "Bilingual EN/FR SaaS, Law 25 fintech & supply chain AI", pain: "Quebec Law 25 bilingual privacy controls complicate quick off-the-shelf tool adoption." },
      { key: "halifax", name: "Halifax", region: "NS", sectors: "OceanTech, maritime logistics & Atlantic healthcare SaaS", pain: "Smaller local hiring pools force founders to look offshore without sacrificing quality or overlap." },
      { key: "winnipeg", name: "Winnipeg", region: "MB", sectors: "Agri-ERP, trucking/rail logistics & insurance automation", pain: "Legacy desktop dispatch and agricultural inventory software blocks automation." },
      { key: "victoria", name: "Victoria", region: "BC", sectors: "Marine tech, climate SaaS & B2B digital products", pain: "Pacific-coast startups need reliable fixed-scope launches before Series A milestones." },
      { key: "quebec-city", name: "Quebec City", region: "QC", sectors: "Insurance tech, precision manufacturing & EN/FR apps", pain: "Insurers and fabricators require custom ERP integrations supporting Law 25 and bilingual UX." },
      { key: "mississauga", name: "Mississauga", region: "ON", sectors: "3PL warehousing, pharma compliance & wholesale ERP", pain: "GTA distribution centers rely on costly per-seat ERPs and brittle manual EDI bridges." },
    ],
  },
  au: {
    code: "au",
    name: "Australia",
    shortName: "AU",
    hreflang: "en-AU",
    ogLocale: "en_AU",
    currencyCode: "AUD",
    currencySymbol: "A$",
    rateMultiplier: 1.54,
    timezoneLabel: "AEST / AEDT / AWST",
    timezoneIana: "Australia/Sydney",
    overlapWindow: "12:00 PM – 05:30 PM AEST / AWST full afternoon collaboration with India (4–5.5h overlap)",
    cloudRegion: "AWS ap-southeast-2 (Sydney) / ap-southeast-4 (Melbourne) / Azure Australia East",
    legalFraming: "UK & India studio billing transparently in AUD with 100% Australian IP ownership & NDA.",
    complianceBodies: ["Australian Privacy Act 1988 (APPs)", "APRA CPS 234 Information Security", "My Health Record / Clinical Privacy", "Consumer Data Right (CDR)"],
    salaryBenchmark: [
      { role: "Senior Full-Stack Engineer (React / Node / Python)", localOnshoreAnnual: "A$145,000 – A$190,000/yr + 11.5% Super", localMonthlyApprox: "A$14,200 – A$18,500/mo", santogeMonthly: "A$4,900 – A$6,300/mo", savingsPercent: "60–68% lower" },
      { role: "Senior AI / ML & RAG Engineer", localOnshoreAnnual: "A$170,000 – A$225,000/yr + Super", localMonthlyApprox: "A$16,500 – A$21,800/mo", santogeMonthly: "A$5,850 – A$7,100/mo", savingsPercent: "62–68% lower" },
      { role: "Australian ERP & Cloud Migration Lead", localOnshoreAnnual: "A$160,000 – A$205,000/yr + Super", localMonthlyApprox: "A$15,400 – A$19,800/mo", santogeMonthly: "A$5,500 – A$6,900/mo", savingsPercent: "61–67% lower" },
    ],
    envPhoneKey: "AU",
    cities: [
      { key: "brisbane", name: "Brisbane", region: "QLD", sectors: "HealthTech, mining/energy ops, Olympic-corridor PropTech & SaaS", pain: "Brisbane firms compete fiercely for local tech talent while costs soar ahead of 2032 infrastructure growth." },
      { key: "perth", name: "Perth", region: "WA", sectors: "Mining-tech, FIFO workforce logistics, resources ERP & AI", pain: "Remote WA resource operations require offline-first mobile apps and ap-southeast-2 cloud resilience." },
      { key: "adelaide", name: "Adelaide", region: "SA", sectors: "Defence-adjacent SaaS, agtech, wine/export ERP & health", pain: "SA mid-market operators need secure sovereign AWS hosting without Tier-1 consultancy price tags." },
      { key: "gold-coast", name: "Gold Coast", region: "QLD", sectors: "Hospitality tech, e-commerce D2C brands & PropTech", pain: "High-growth QLD commerce brands stuck on aging Magento stores lose conversion speed daily." },
      { key: "canberra", name: "Canberra", region: "ACT", sectors: "Compliance SaaS, secure document portals & cyber tooling", pain: "High security compliance expectations stall product releases without senior automated QA & IaC." },
      { key: "newcastle", name: "Newcastle", region: "NSW", sectors: "Clean-energy transitions, port logistics & industrial ERP", pain: "Hunter region engineering businesses run on fragmented Excel workbooks across field crews." },
      { key: "hobart", name: "Hobart", region: "TAS", sectors: "Aquaculture/agri-traceability, tourism & clean SaaS", pain: "Island logistics and cold-chain traceability need reliable custom IoT/ERP portals." },
      { key: "geelong", name: "Geelong", region: "VIC", sectors: "Advanced manufacturing, NDIS/health admin & insurance systems", pain: "NDIS & health operators waste dozens of admin hours re-keying participant compliance PDFs." },
      { key: "sunshine-coast", name: "Sunshine Coast", region: "QLD", sectors: "Remote B2B SaaS, trades/construction apps & e-commerce", pain: "Founder-led SaaS teams need dedicated full-stack + Flutter capacity at predictable AUD rates." },
      { key: "parramatta", name: "Parramatta", region: "NSW", sectors: "Western Sydney construction ERP, 3PL & fintech ops", pain: "Large Greater Western Sydney logistics hubs need sub-minute inventory and Xero/MYOB sync." },
    ],
  },
}

/** "$" needs its code; "£", "CA$", "A$" and "AED" already name the currency */
export const codeSuffix = (cfg: CountryConfig) => (cfg.currencySymbol === "$" ? ` ${cfg.currencyCode}` : "")

/** country name as it reads mid-sentence */
export const inText = (cfg: CountryConfig) => (["us", "uk", "ae"].includes(cfg.code) ? `the ${cfg.name}` : cfg.name)
/** country used as an adjective: "US companies", "Canadian companies" */
export const asAdjective = (cfg: CountryConfig) => ({ ca: "Canadian", au: "Australian" })[cfg.code as string] ?? cfg.shortName
/** "Austin, TX", but "Sharjah" rather than "Sharjah, Sharjah" */
const placeName = (city: CountryConfig["cities"][number]) => (city.name.startsWith(city.region) ? city.name : `${city.name}, ${city.region}`)

function fmtMoney(cfg: CountryConfig, usdAmount: number): string {
  const val = Math.round((usdAmount * cfg.rateMultiplier) / 500) * 500
  return `${cfg.currencySymbol}${val.toLocaleString("en-US")}`
}

const MATRIX_A_INDUSTRIES = [
  { key: "healthcare", short: "Healthcare", name: "Healthcare & Telehealth", focus: "encrypted EHR intake, HL7/FHIR sync, and zero-leakage clinical AI" },
  { key: "fintech", short: "FinTech", name: "FinTech & Payments", focus: "double-entry ledgers, KYC/KYB onboarding, and immutable audit trails" },
  { key: "ecommerce", short: "E-Commerce", name: "E-Commerce & B2B Retail", focus: "sub-second storefronts, multi-warehouse sync, and wholesale portals" },
  { key: "manufacturing", short: "Manufacturing", name: "Manufacturing & ERP", focus: "multi-level BOM costing, shop-floor offline tablets, and RFQ automation" },
  { key: "logistics", short: "Logistics", name: "Logistics & Fleet", focus: "offline driver POD mobile capture, dispatch boards, and EDI bridges" },
  { key: "real-estate", short: "Real Estate", name: "Real Estate & PropTech", focus: "owner/tenant portals, automated lease OCR, and MLS/CRM sync" },
  { key: "saas", short: "B2B SaaS", name: "B2B SaaS Platforms", focus: "multi-tenant PostgreSQL RLS, SAML SSO, and metered billing" },
  { key: "insurance", short: "Insurance", name: "InsurTech & Claims", focus: "FNOL document AI triage, policy quoting engines, and broker portals" },
  { key: "legal", short: "LegalTech", name: "LegalTech & Compliance", focus: "matter-level ethical walls, private VPC contract RAG, and billing transparency" },
  { key: "energy", short: "Energy & Field Ops", name: "Energy, Construction & Field Ops", focus: "remote-site offline inspections, asset maintenance, and ESG reporting" },
]

const MATRIX_A_SERVICES = [
  { key: "custom-software-development", short: "Custom Software", name: "Custom Software Development", minUsd: 16000, maxUsd: 68000, wks: "8–16 weeks", stack: ["Next.js", "TypeScript", "Python / FastAPI", "PostgreSQL"] },
  { key: "ai-agent-platform", short: "AI & Agent Development", name: "Private AI & Agent Systems", minUsd: 12000, maxUsd: 42000, wks: "5–10 weeks", stack: ["Azure OpenAI / Bedrock", "MCP Tools", "pgvector RAG", "Python"] },
  { key: "erp-system-development", short: "ERP Development", name: "Custom ERP Development", minUsd: 26000, maxUsd: 92000, wks: "12–22 weeks", stack: ["Python / Django", "Next.js", "PostgreSQL", "EDI / Accounting API"] },
  { key: "mobile-app-development", short: "Mobile Apps", name: "iOS & Android Mobile App", minUsd: 15000, maxUsd: 52000, wks: "8–14 weeks", stack: ["Flutter / Dart", "SQLite Offline", "Node.js", "Biometric Auth"] },
  { key: "cloud-security-modernization", short: "Cloud & Compliance", name: "Cloud & Compliance Hardening", minUsd: 8500, maxUsd: 34000, wks: "4–8 weeks", stack: ["AWS / Azure VPC", "Terraform IaC", "GitHub CI/CD", "Playwright QA"] },
]

const MATRIX_B_MIGRATIONS = [
  { key: "legacy-php-to-nextjs", short: "PHP to Next.js Migration", name: "Migrate Legacy PHP to Next.js & Node/Python", minUsd: 14000, maxUsd: 48000, stack: ["Next.js App Router", "TypeScript", "Python / Node", "Playwright E2E"] },
  { key: "legacy-dotnet-to-azure", short: ".NET to Azure Migration", name: "Migrate Legacy .NET Framework to .NET 8 & Azure", minUsd: 16000, maxUsd: 58000, stack: [".NET 8", "Azure App Service", "Azure SQL", "Strangler Proxy"] },
  { key: "magento-to-shopify-plus", short: "Magento to Shopify Plus", name: "Magento to Shopify Plus & Headless Migration", minUsd: 12000, maxUsd: 44000, stack: ["Shopify Plus", "Hydrogen / Next.js", "ERP Webhook Sync", "301 SEO Preservation"] },
  { key: "excel-access-to-cloud-erp", short: "Excel to Cloud ERP", name: "Replace Excel & Access Databases with Cloud ERP", minUsd: 18000, maxUsd: 62000, stack: ["Next.js", "PostgreSQL", "Python FastAPI", "Automated CSV/SQL ETL"] },
  { key: "monolith-to-microservices", short: "Monolith to Modular APIs", name: "Strangler-Fig Monolith to Modular APIs Migration", minUsd: 20000, maxUsd: 72000, stack: ["Docker / ECS", "Kafka / Redis", "API Gateway", "Zero-Downtime Cutover"] },
  { key: "wordpress-to-headless-nextjs", short: "WordPress to Next.js", name: "WordPress / Slow CMS to Sub-Second Next.js", minUsd: 9000, maxUsd: 28000, stack: ["Next.js SSR", "Cloudflare Edge", "Structured CMS", "Core Web Vitals 95+"] },
  { key: "failed-software-project-rescue", short: "Software Project Rescue", name: "Rescue Stalled or Failed Software Project", minUsd: 11000, maxUsd: 38000, stack: ["48h Code Audit", "Playwright Test Net", "Dedicated Pod", "Weekly Ship Cadence"] },
  { key: "sql-server-to-postgresql-aws", short: "SQL Server to PostgreSQL", name: "On-Prem SQL Server / Oracle to AWS PostgreSQL", minUsd: 12000, maxUsd: 42000, stack: ["AWS DMS", "PostgreSQL RLS", "Read Replicas", "Schema Parity Tests"] },
  { key: "react-native-to-flutter", short: "React Native to Flutter", name: "Migrate Brittle Legacy App to Flutter iOS & Android", minUsd: 14000, maxUsd: 46000, stack: ["Flutter 3.x", "Riverpod", "Offline Sync", "Store Migration"] },
  { key: "manual-ops-to-ai-workflow", short: "Manual Ops to AI Workflow", name: "Legacy Manual Back-Office to Private AI & MCP Automation", minUsd: 12000, maxUsd: 39000, stack: ["MCP Tooling", "OCR Extraction", "Zero-Retention LLM", "Approval Queues"] },
]

const MATRIX_B_PATHS = [
  { key: "service", short: "Service", label: "Turnkey Migration Service", mult: 1.0 },
  { key: "zero-downtime", short: "Zero Downtime", label: "Zero-Downtime Parallel Cutover", mult: 1.15 },
  { key: "rescue-pod", short: "Rescue Team", label: "Dedicated Rescue Squad", mult: 0.9 },
  { key: "enterprise", short: "Enterprise", label: "Enterprise Governance Scope", mult: 1.35 },
  { key: "audit-plan", short: "Audit & Roadmap", label: "48h Audit + Fixed Roadmap", mult: 0.85 },
]

const MATRIX_C_BUILDS = [
  { key: "ai-saas-mvp", name: "AI SaaS MVP", minUsd: 14000, maxUsd: 38000, wks: "6–10 weeks" },
  { key: "custom-erp-system", name: "Custom ERP System", minUsd: 28000, maxUsd: 88000, wks: "12–22 weeks" },
  { key: "telehealth-app", name: "Compliant Telehealth App", minUsd: 20000, maxUsd: 62000, wks: "10–16 weeks" },
  { key: "fintech-payment-app", name: "FinTech & Wallet App", minUsd: 24000, maxUsd: 78000, wks: "10–18 weeks" },
  { key: "ecommerce-website", name: "Custom E-Commerce / B2B Store", minUsd: 12000, maxUsd: 42000, wks: "6–12 weeks" },
  { key: "custom-crm-portal", name: "Bespoke CRM & Operations Portal", minUsd: 15000, maxUsd: 46000, wks: "8–14 weeks" },
  { key: "private-rag-chatbot", name: "Private Enterprise RAG & MCP Bot", minUsd: 10000, maxUsd: 32000, wks: "4–8 weeks" },
  { key: "flutter-mobile-app", name: "Cross-Platform Mobile App", minUsd: 16000, maxUsd: 48000, wks: "8–14 weeks" },
  { key: "legacy-rewrite", name: "Legacy System Modernization", minUsd: 18000, maxUsd: 65000, wks: "10–18 weeks" },
  { key: "dedicated-dev-team", name: "Dedicated Monthly Dev Squad", minUsd: 10200, maxUsd: 16800, wks: "Monthly (3–5 Staff)" },
]

const MATRIX_C_ANGLES = [
  { key: "cost-2026", short: "Cost 2026", label: "2026 Pricing Guide", mult: 1.0 },
  { key: "cost-breakdown", short: "Cost Breakdown", label: "Itemized Cost Breakdown", mult: 1.0 },
  { key: "agency-vs-offshore", short: "Agency vs Pod Cost", label: "Onshore Agency vs Dedicated Pod Cost", mult: 0.95 },
  { key: "enterprise-budget", short: "Enterprise Budget", label: "Production & Compliance Budget Guide", mult: 1.25 },
]

const MATRIX_D_FOCUSES = [
  { key: "hub", h1: "Custom Software & AI Partner", label: "Custom Software & AI Hub", minUsd: 14000, maxUsd: 65000, wks: "6–16 weeks" },
  { key: "custom-software-development", label: "Custom Software Agency", minUsd: 15000, maxUsd: 75000, wks: "8–16 weeks" },
  { key: "ai-integration", label: "AI Integration & RAG Services", minUsd: 10000, maxUsd: 42000, wks: "4–9 weeks" },
  { key: "erp-development", label: "Custom ERP Development", minUsd: 26000, maxUsd: 95000, wks: "12–22 weeks" },
  { key: "saas-mvp-development", label: "SaaS MVP Development", minUsd: 12000, maxUsd: 38000, wks: "6–10 weeks" },
  { key: "mobile-app-development", label: "Web & Mobile App Development", minUsd: 15000, maxUsd: 54000, wks: "8–14 weeks" },
  { key: "hire-dedicated-developers", h1: "Dedicated Software Engineers", label: "Hire Dedicated Engineers", minUsd: 3400, maxUsd: 14000, wks: "1–2 wk kickoff" },
]

function buildPricingRows(cfg: CountryConfig, minUsd: number, maxUsd: number): CountryProgrammaticPage["pricingRows"] {
  const mvpMin = fmtMoney(cfg, minUsd)
  const mvpMax = fmtMoney(cfg, Math.round((minUsd + maxUsd) * 0.45))
  const midMin = fmtMoney(cfg, Math.round((minUsd + maxUsd) * 0.45))
  const midMax = fmtMoney(cfg, maxUsd)
  const entMin = fmtMoney(cfg, maxUsd)
  const entMax = fmtMoney(cfg, Math.round(maxUsd * 1.65))
  const podRate = fmtMoney(cfg, 3400)
  return [
    { tier: "Phase 1 Focused MVP / Audit", scope: "Core production workflow, auth, CI/CD & cloud VPC setup", localCost: `${mvpMin} – ${mvpMax}${codeSuffix(cfg)}`, duration: "6–10 weeks" },
    { tier: "Production Growth Release", scope: "Multi-role UX, ERP/API sync, automated Playwright E2E suite", localCost: `${midMin} – ${midMax}${codeSuffix(cfg)}`, duration: "10–16 weeks" },
    { tier: "Enterprise Regulated Rollout", scope: `${cfg.complianceBodies[0]}, SSO/RBAC, multi-region HA`, localCost: `${entMin} – ${entMax}+${codeSuffix(cfg)}`, duration: "16–24 weeks" },
    { tier: "Dedicated Monthly Engineer", scope: "Full-time permanent developer overlapping your timezone", localCost: `From ${podRate}${codeSuffix(cfg)}/mo`, duration: "Rolling monthly" },
  ]
}

const cachedByCountry: Partial<Record<CountryCode, CountryProgrammaticPage[]>> = {}
const cachedSlugMap: Partial<Record<CountryCode, Record<string, CountryProgrammaticPage>>> = {}

function buildFlagships(cfg: CountryConfig): CountryProgrammaticPage[] {
  const specs: {
    slug: string
    badge: string
    h1: string
    metaTitle: string
    metaDesc: string
    matrix: CountryProgrammaticPage["matrix"]
    minUsd: number
    maxUsd: number
    wks: string
    stack: string[]
    problem: string
  }[] = [
    {
      slug: "migrate-legacy-php-to-nextjs",
      badge: `${cfg.shortName} Migration · PHP → Next.js`,
      h1: `Migrate Legacy PHP to Next.js & TypeScript for ${asAdjective(cfg)} Teams`,
      metaTitle: clip(`Migrate Legacy PHP to Next.js ${cfg.shortName} | SantoGe`, 60),
      metaDesc: `Zero-downtime PHP/Laravel migration to Next.js for ${asAdjective(cfg)} companies (${cfg.currencyCode} pricing, ${cfg.complianceBodies[0]}). Free 48h audit.`,
      matrix: "migration-rescue",
      minUsd: 14000,
      maxUsd: 48000,
      wks: "8–16 weeks strangler-fig rollout",
      stack: ["Next.js App Router", "TypeScript", "Python / Node API", "Playwright QA"],
      problem: "Slow PHP 7/8 monoliths hurting Core Web Vitals, security patching, and developer retention.",
    },
    {
      slug: "rescue-failed-software-project",
      badge: `${cfg.shortName} Project Rescue · 48h Triage`,
      h1: `Rescue a Stalled or Failed Software Project in ${inText(cfg)}`,
      metaTitle: clip(`Rescue Failed Software Project ${cfg.shortName} | SantoGe`, 60),
      metaDesc: `Take over broken vendor or agency codebases for ${asAdjective(cfg)} teams. 48-hour code audit, Playwright test safety net & ${cfg.currencyCode} sprints.`,
      matrix: "migration-rescue",
      minUsd: 11000,
      maxUsd: 38000,
      wks: "48h triage + 4–10 wk recovery",
      stack: ["48h Repo Triage", "Playwright Regression", "PostgreSQL Repair", "Weekly Staging"],
      problem: "Over-budget agencies leaving undocumented, buggy builds with missed launch dates.",
    },
    {
      slug: "magento-to-shopify-plus-migration",
      badge: `${cfg.shortName} Commerce · Magento → Shopify Plus`,
      h1: `Magento to Shopify Plus & Custom ERP Migration (${cfg.name})`,
      metaTitle: clip(`Magento to Shopify Plus Migration ${cfg.shortName} | SantoGe`, 60),
      metaDesc: `Zero-SEO-loss Magento 2 to Shopify Plus migration in ${cfg.currencyCode} for ${asAdjective(cfg)} merchants. ERP sync + <1.5s speed.`,
      matrix: "migration-rescue",
      minUsd: 12000,
      maxUsd: 44000,
      wks: "6–12 weeks cutover",
      stack: ["Shopify Plus", "Hydrogen / Next.js", "301 SEO Preservation", "ERP Bridge"],
      problem: "Heavy Magento hosting costs, slow checkout speed, and constant extension conflicts.",
    },
    {
      slug: "cost-to-build-ai-saas-mvp",
      badge: `${cfg.shortName} Cost Index · AI SaaS MVP`,
      h1: `Cost to Build an AI SaaS MVP in ${inText(cfg)} (${cfg.currencyCode} 2026 Breakdown)`,
      metaTitle: clip(`Cost to Build AI SaaS MVP ${cfg.shortName} (${cfg.currencySymbol} 2026)`, 60),
      metaDesc: `Real ${cfg.currencyCode} cost breakdown for building an AI SaaS MVP in ${inText(cfg)}. Compare onshore vs 80+ engineer pod + instant calculator.`,
      matrix: "cost-pricing",
      minUsd: 14000,
      maxUsd: 38000,
      wks: "6–10 weeks launch",
      stack: ["Next.js", "OpenAI / Claude VPC", "pgvector RAG", "Stripe Billing"],
      problem: "Founders unsure whether custom AI SaaS requires $150k onshore seed burn or a lean Phase 1 squad.",
    },
  ]

  if (cfg.code === "us") {
    specs.push(
      {
        slug: "hipaa-compliant-telehealth-app-development",
        badge: "US Compliance · HIPAA Telehealth",
        h1: "HIPAA-Compliant Telehealth App Development Company (USA)",
        metaTitle: "HIPAA Compliant Telehealth App Development USA | SantoGe",
        metaDesc: "Build HIPAA-ready telehealth & patient portals in AWS us-east-1 BAA VPC. USD fixed/pod pricing, HL7/FHIR sync. Free 48h audit.",
        matrix: "compliance-industry",
        minUsd: 20000,
        maxUsd: 64000,
        wks: "10–16 weeks Phase 1",
        stack: ["HL7 / FHIR R4", "AWS BAA VPC", "React / Flutter", "WebRTC / Audit Logs"],
        problem: "US telehealth startups stalled by manual intake, fragile video APIs, and strict PHI encryption requirements.",
      },
      {
        slug: "finra-compliant-fintech-software",
        badge: "US Compliance · FINRA & SOC 2 FinTech",
        h1: "FINRA & SOC 2 Compliant FinTech Software Engineering (USA)",
        metaTitle: "FINRA Compliant FinTech Software USA | SantoGe",
        metaDesc: "Audit-ready brokerage, wealth & ledger software built around FINRA & SEC 17a-4 controls. Immutable logs, USD pricing.",
        matrix: "compliance-industry",
        minUsd: 26000,
        maxUsd: 82000,
        wks: "12–20 weeks Phase 1",
        stack: ["Immutable Ledger DB", "Plaid / ACH / Stripe", "WORM Audit Storage", "Playwright QA"],
        problem: "WealthTech and lending teams slowed down by legacy compliance reporting and bank sponsor infosec reviews.",
      },
    )
  } else if (cfg.code === "uk") {
    specs.push(
      {
        slug: "gdpr-compliant-healthtech-development",
        badge: "UK Compliance · UK GDPR & NHS DTAC",
        h1: "UK GDPR & NHS DTAC Compliant HealthTech Software Development",
        metaTitle: "GDPR Compliant HealthTech Development UK (£) | SantoGe",
        metaDesc: "HealthTech engineering in London eu-west-2. UK GDPR, clinical audit trails & GBP invoicing. 80+ engineers.",
        matrix: "compliance-industry",
        minUsd: 18000,
        maxUsd: 58000,
        wks: "10–16 weeks Phase 1",
        stack: ["AWS eu-west-2 London", "FHIR / HL7", "UK GDPR Audit Logs", "Next.js & Flutter"],
        problem: "UK private clinics and digital health startups needing sovereign London hosting and clean DSPT/DTAC readiness.",
      },
      {
        slug: "fca-fintech-software-agency",
        badge: "UK Compliance · FCA Regulated FinTech",
        h1: "FCA-Aligned FinTech Software & Open Banking Engineering Agency (UK)",
        metaTitle: "FCA FinTech Software Agency UK (£ GBP) | SantoGe",
        metaDesc: "Build Open Banking, KYB & payment ledger software for UK regulated firms. GBP pricing & GMT overlap.",
        matrix: "compliance-industry",
        minUsd: 24000,
        maxUsd: 78000,
        wks: "12–18 weeks Phase 1",
        stack: ["UK Open Banking API", "Double-Entry PostgreSQL", "SOC 2 RBAC", "London VPC"],
        problem: "Regulated UK fintechs paying excessive £900+/day onshore retainers while core payment modules wait in backlog.",
      },
    )
  } else if (cfg.code === "ae") {
    specs.push(
      {
        slug: "difc-fintech-app-development",
        badge: "UAE Compliance · DIFC & ADGM FinTech",
        h1: "DIFC & ADGM Compliant FinTech App Development Company (UAE)",
        metaTitle: "DIFC FinTech App Development UAE (AED) | SantoGe",
        metaDesc: "Build DIFC & ADGM aligned wealth, payments & KYB apps hosted in AWS me-central-1 UAE. AED pricing & GST overlap.",
        matrix: "compliance-industry",
        minUsd: 22000,
        maxUsd: 74000,
        wks: "10–18 weeks Phase 1",
        stack: ["AWS me-central-1 UAE", "Arabic RTL + EN", "UAEPASS / KYC APIs", "Immutable Ledgers"],
        problem: "DIFC/ADGM financial startups facing 6+ month Dubai vendor timelines and strict data residency rules.",
      },
      {
        slug: "dubai-real-estate-crm-development",
        badge: "UAE PropTech · Dubai Custom CRM",
        h1: "Dubai Real Estate CRM, Off-Plan Portal & ERP Development (AED)",
        metaTitle: "Dubai Real Estate CRM Development Company | SantoGe",
        metaDesc: "Custom Arabic/English real estate CRM, RERA workflow & developer escrow portals for Dubai brokerages. AED pricing.",
        matrix: "compliance-industry",
        minUsd: 16000,
        maxUsd: 52000,
        wks: "8–14 weeks Phase 1",
        stack: ["Next.js RTL/LTR", "WhatsApp CRM Bridge", "Lead Routing AI", "Flutter Agent App"],
        problem: "High-volume Dubai brokerages leaking off-plan buyer leads across disconnected spreadsheets and sluggish generic CRMs.",
      },
      {
        slug: "ecommerce-website-development-cost-dubai",
        badge: "UAE Cost Guide · Dubai E-Commerce",
        h1: "E-Commerce Website Development Cost in Dubai & UAE (2026 AED Guide)",
        metaTitle: "Ecommerce Development Cost Dubai 2026 (AED) | SantoGe",
        metaDesc: "Transparent AED cost breakdown for D2C & B2B ecommerce stores in Dubai. Compare Telr/Stripe UAE, ERP sync & mobile apps.",
        matrix: "cost-pricing",
        minUsd: 12000,
        maxUsd: 42000,
        wks: "6–12 weeks launch",
        stack: ["Shopify Plus / Next.js", "Tabby / Tamara / Telr", "Arabic RTL UX", "Aramex / DHL API"],
        problem: "Dubai retail and B2B distributors quoted wildly inconsistent AED agency prices without transparent technical scope.",
      },
    )
  } else if (cfg.code === "ca") {
    specs.push(
      {
        slug: "custom-erp-development-cost-toronto",
        badge: "Canada Cost Guide · Toronto Custom ERP",
        h1: "Custom ERP Development Cost in Toronto & Canada (2026 CAD Breakdown)",
        metaTitle: "Custom ERP Development Cost Toronto (2026 CAD) | SantoGe",
        metaDesc: "Full CAD cost guide for custom ERP systems in Toronto & Ontario. Compare NetSuite renewals vs owned Python/Next.js ERP.",
        matrix: "cost-pricing",
        minUsd: 26000,
        maxUsd: 86000,
        wks: "12–22 weeks phased",
        stack: ["AWS ca-central-1", "QuickBooks / EDI", "PostgreSQL", "Next.js ERP UI"],
        problem: "Ontario manufacturers & 3PL operators squeezed by recurring per-user NetSuite licensing and custom integration gaps.",
      },
      {
        slug: "pipeda-compliant-healthtech-development",
        badge: "Canada Compliance · PIPEDA & PHIPA",
        h1: "PIPEDA & PHIPA Compliant HealthTech Software Development (Canada)",
        metaTitle: "PIPEDA Compliant HealthTech Development CA | SantoGe",
        metaDesc: "Canadian patient portals & clinic automation engineered in AWS ca-central-1 Montreal. PIPEDA/PHIPA privacy & CAD pricing.",
        matrix: "compliance-industry",
        minUsd: 18000,
        maxUsd: 58000,
        wks: "10–16 weeks Phase 1",
        stack: ["AWS Montreal", "EN/FR Bilingual UI", "FHIR APIs", "Encrypted Audit Logs"],
        problem: "Canadian clinic operators struggling to build bilingual, PIPEDA/Law 25 compliant telehealth workflows affordably.",
      },
    )
  } else if (cfg.code === "au") {
    specs.push(
      {
        slug: "apra-cps234-fintech-software-development",
        badge: "Australia Compliance · APRA CPS 234",
        h1: "APRA CPS 234 & Privacy Act Compliant FinTech Development (Australia)",
        metaTitle: "APRA CPS 234 FinTech Software Australia | SantoGe",
        metaDesc: "Sydney ap-southeast-2 cloud fintech, CDR & payment systems in AUD. Hardened RBAC, audit logs & 4–5h AEST overlap.",
        matrix: "compliance-industry",
        minUsd: 22000,
        maxUsd: 72000,
        wks: "10–18 weeks Phase 1",
        stack: ["AWS Sydney", "CDR Open Banking", "PostgreSQL Ledgers", "Zero-Trust IAM"],
        problem: "Australian fintechs & super-adjacent platforms delayed by local Sydney engineer shortages and infosec sign-offs.",
      },
      {
        slug: "my-health-record-telehealth-app-development",
        badge: "Australia HealthTech · Clinical & NDIS",
        h1: "Australian HealthTech, Clinical Portal & NDIS Software Development (AUD)",
        metaTitle: "Healthcare & NDIS App Development Australia | SantoGe",
        metaDesc: "Build Privacy Act compliant telehealth & NDIS operations software hosted in Sydney. AUD milestones & AEST overlap.",
        matrix: "compliance-industry",
        minUsd: 17000,
        maxUsd: 56000,
        wks: "8–15 weeks Phase 1",
        stack: ["AWS ap-southeast-2", "HL7 / FHIR AU", "Flutter + Next.js", "Xero Sync"],
        problem: "Australian multi-site clinics & NDIS providers buried under manual claiming, rostering, and paper intake.",
      },
    )
  }

  return specs.map((s) => {
    const localMin = fmtMoney(cfg, s.minUsd)
    const localMax = fmtMoney(cfg, s.maxUsd)
    return {
      country: cfg.code,
      slug: s.slug,
      matrix: s.matrix,
      badge: s.badge,
      metaTitle: clip(s.metaTitle, 60),
      metaDescription: clipSentence(s.metaDesc, 155),
      h1: s.h1,
      answerFirst: `Tailored for ${asAdjective(cfg)} decision-makers: transparent ${localMin}–${localMax}${codeSuffix(cfg)} milestones, hosted strictly in ${cfg.cloudRegion} around ${cfg.complianceBodies[0]}, engineered by 80+ permanent developers with ${cfg.overlapWindow}.`,
      priceRangeLocal: `${localMin} – ${localMax}${codeSuffix(cfg)}`,
      minNumericPrice: Math.round(s.minUsd * cfg.rateMultiplier),
      maxNumericPrice: Math.round(s.maxUsd * cfg.rateMultiplier),
      timeline: s.wks,
      localComplianceLaws: cfg.complianceBodies,
      pricingRows: buildPricingRows(cfg, s.minUsd, s.maxUsd),
      painPoints: [
        s.problem,
        `High ${asAdjective(cfg)} onshore agency day rates forcing delays on critical roadmap modules`,
        `Strict need for ${cfg.complianceBodies[0]} & Day-1 source-code IP ownership`,
      ],
      deliverables: [
        `Architecture & ERD tailored to ${cfg.cloudRegion}`,
        "Bi-weekly live demos + automated Playwright & API QA coverage",
        `${cfg.legalFraming}`,
      ],
      caseBlueprint: {
        title: `${cfg.shortName} Reference Delivery Model (${s.badge})`,
        problem: s.problem,
        architecture: `Deployed inside ${cfg.cloudRegion} adhering to ${cfg.complianceBodies.join(", ")}.`,
        stack: s.stack,
      },
      relatedSlugs: [
        "cost-to-build-ai-saas-mvp",
        "rescue-failed-software-project",
        `${cfg.cities[0].key}-hub`,
        `${cfg.cities[1].key}-hub`,
      ],
      faqs: [
        {
          question: `What is the realistic ${cfg.currencyCode} investment in ${inText(cfg)}?`,
          answer: `Phase 1 engagements typically sit between ${localMin} and ${localMax}${codeSuffix(cfg)} depending on third-party integrations and ${cfg.complianceBodies[0]} scope.`,
        },
        {
          question: `How does ${asAdjective(cfg)} IP protection & data residency work?`,
          answer: `${cfg.legalFraming} Infrastructure runs strictly inside ${cfg.cloudRegion}.`,
        },
      ],
    }
  })
}

function buildCountryPages(code: CountryCode): CountryProgrammaticPage[] {
  const existing = cachedByCountry[code]
  if (existing) return existing

  const cfg = COUNTRY_CONFIGS[code]
  const seen = new Set<string>()
  const pages: CountryProgrammaticPage[] = []

  const add = (p: CountryProgrammaticPage) => {
    if (seen.has(p.slug)) return
    seen.add(p.slug)
    pages.push(p)
  }

  // 1. Flagships first (guaranteed priority exact URLs)
  for (const fp of buildFlagships(cfg)) add(fp)

  // 2. Matrix A: 10 Industries x 5 Services = 50 Pages
  for (const ind of MATRIX_A_INDUSTRIES) {
    for (const svc of MATRIX_A_SERVICES) {
      const slug = `${ind.key}-${svc.key}`
      const localMin = fmtMoney(cfg, svc.minUsd)
      const localMax = fmtMoney(cfg, svc.maxUsd)
      add({
        country: code,
        slug,
        matrix: "compliance-industry",
        badge: `${cfg.shortName} Compliance · ${ind.name}`,
        metaTitle: clip(`${ind.short} ${svc.short} ${cfg.shortName} (${cfg.currencyCode}) | SantoGe`, 60),
        metaDescription: clipSentence(`${ind.name} ${svc.name} for ${inText(cfg)} (${cfg.complianceBodies[0]}). ${localMin}–${localMax}${codeSuffix(cfg)}. Free 48h audit.`, 155),
        h1: `${ind.name} ${svc.name} for ${asAdjective(cfg)} Companies`,
        answerFirst: `We architect compliant ${midSentence(ind.name)} platforms in ${inText(cfg)} focused on ${ind.focus}. Delivered by 80+ permanent engineers with ${cfg.overlapWindow}, ${localMin}–${localMax}${codeSuffix(cfg)} pricing, and ${cfg.complianceBodies[0]}.`,
        priceRangeLocal: `${localMin} – ${localMax}${codeSuffix(cfg)}`,
        minNumericPrice: Math.round(svc.minUsd * cfg.rateMultiplier),
        maxNumericPrice: Math.round(svc.maxUsd * cfg.rateMultiplier),
        timeline: svc.wks,
        localComplianceLaws: cfg.complianceBodies,
        pricingRows: buildPricingRows(cfg, svc.minUsd, svc.maxUsd),
        painPoints: [
          `Manual operational bottlenecks slowing ${midSentence(ind.name)} teams around ${ind.focus}`,
          `Procurement stalling over missing ${cfg.complianceBodies[0]} & ${cfg.complianceBodies[1]} controls`,
          `Inflated ${asAdjective(cfg)} agency quotes exhausting seed or quarterly IT budgets`,
        ],
        deliverables: [
          `Cloud architecture hosted inside ${cfg.cloudRegion}`,
          "Clean TypeScript/Python codebase committed daily to your GitHub under mutual NDA",
          "Automated Playwright E2E regression & API security verification",
        ],
        caseBlueprint: {
          title: `${cfg.shortName} ${ind.name} Reference Stack`,
          problem: `${asAdjective(cfg)} ${midSentence(ind.name)} operators replacing disconnected spreadsheets and non-compliant tools.`,
          architecture: `Enforces ${cfg.complianceBodies[0]} with encrypted PostgreSQL storage inside ${cfg.cloudRegion}.`,
          stack: svc.stack,
        },
        relatedSlugs: [
          "cost-to-build-ai-saas-mvp",
          `${cfg.cities[0].key}-hub`,
          `${cfg.cities[2].key}-hub`,
          "rescue-failed-software-project",
        ],
        faqs: [
          {
            question: `How much does ${midSentence(ind.name)} ${midSentence(svc.name)} cost in ${inText(cfg)}?`,
            answer: `Typical Phase 1 launches cost ${localMin}–${localMax}${codeSuffix(cfg)} (${svc.wks}), saving 50–65% versus local onshore rates.`,
          },
          {
            question: `Where is our ${asAdjective(cfg)} production data stored?`,
            answer: `Strictly inside your corporate cloud account in ${cfg.cloudRegion} aligned with ${cfg.complianceBodies.slice(0, 2).join(" and ")}.`,
          },
        ],
      })
    }
  }

  // 3. Matrix B: 10 Migrations/Rescue x 5 Paths = 50 Pages
  for (const mig of MATRIX_B_MIGRATIONS) {
    for (const path of MATRIX_B_PATHS) {
      const slug = `${mig.key}-${path.key}`
      const sMin = Math.round(mig.minUsd * path.mult)
      const sMax = Math.round(mig.maxUsd * path.mult)
      const localMin = fmtMoney(cfg, sMin)
      const localMax = fmtMoney(cfg, sMax)
      add({
        country: code,
        slug,
        matrix: "migration-rescue",
        badge: `${cfg.shortName} Migration · ${path.label}`,
        metaTitle: clip(`${mig.short}: ${path.short} ${cfg.shortName}`, 60),
        metaDescription: clipSentence(`${path.label}: ${mig.name} for ${asAdjective(cfg)} businesses. ${localMin}–${localMax}${codeSuffix(cfg)}, zero-downtime cutover.`, 155),
        h1: `${mig.name} — ${path.label} (${cfg.name})`,
        answerFirst: `Modernize brittle legacy codebases in ${inText(cfg)} cleanly without halting revenue. Under mutual NDA, our 80+ engineers deliver ${midSentence(path.label)} starting from ${localMin}${codeSuffix(cfg)} inside ${cfg.cloudRegion}.`,
        priceRangeLocal: `${localMin} – ${localMax}${codeSuffix(cfg)}`,
        minNumericPrice: Math.round(sMin * cfg.rateMultiplier),
        maxNumericPrice: Math.round(sMax * cfg.rateMultiplier),
        timeline: "6–16 weeks incremental cutover",
        localComplianceLaws: cfg.complianceBodies,
        pricingRows: buildPricingRows(cfg, sMin, sMax),
        painPoints: [
          "Security vulnerabilities & unsupported frameworks blocking enterprise audits",
          "Original agency or contractor unreachable while production outages escalate",
          "Fear that a big-bang rewrite will stall features for 12+ months",
        ],
        deliverables: [
          "48-hour dependency, schema & Core Web Vitals teardown before Sprint 1",
          "Automated Playwright E2E regression tests protecting live revenue flows",
          "Incremental strangler-fig module cutover with zero-downtime rollback",
        ],
        caseBlueprint: {
          title: `${cfg.shortName} ${path.label} Modernization Flow`,
          problem: `Replacing slow legacy systems without corrupting historical ${asAdjective(cfg)} financial or customer records.`,
          architecture: `Blue-green reverse proxy routing + parity verification scripts in ${cfg.cloudRegion}.`,
          stack: mig.stack,
        },
        relatedSlugs: [
          "rescue-failed-software-project",
          "migrate-legacy-php-to-nextjs",
          `${cfg.cities[1].key}-hub`,
          "custom-erp-system-cost-2026",
        ],
        faqs: [
          {
            question: "Can you migrate our live platform without freezing operations?",
            answer: "Yes — we use a strangler-fig API bridge and Playwright safety net so customers stay live throughout migration.",
          },
          {
            question: `What currency and legal contract protects ${asAdjective(cfg)} clients?`,
            answer: cfg.legalFraming,
          },
        ],
      })
    }
  }

  // 4. Matrix C: 10 Product Builds x 4 Pricing Perspectives = 40 Pages
  for (const b of MATRIX_C_BUILDS) {
    for (const ang of MATRIX_C_ANGLES) {
      const slug = `${b.key}-${ang.key}`
      const sMin = Math.round(b.minUsd * ang.mult)
      const sMax = Math.round(b.maxUsd * ang.mult)
      const localMin = fmtMoney(cfg, sMin)
      const localMax = fmtMoney(cfg, sMax)
      add({
        country: code,
        slug,
        matrix: "cost-pricing",
        badge: `${cfg.shortName} ${cfg.currencyCode} Cost · ${b.name}`,
        metaTitle: clip(`${b.name} ${ang.short} ${cfg.shortName} (${cfg.currencyCode})`, 60),
        metaDescription: clipSentence(`${ang.label} for ${b.name} in ${inText(cfg)}: ${localMin}–${localMax}${codeSuffix(cfg)} (${b.wks}). Interactive ${cfg.currencyCode} calculator inside.`, 155),
        h1: `${b.name} — ${ang.label} for ${inText(cfg)} (${cfg.currencyCode})`,
        answerFirst: `Real 2026 ${cfg.currencyCode} pricing data: building a production ${b.name} for ${asAdjective(cfg)} organizations ranges ${localMin}–${localMax}${codeSuffix(cfg)} (${b.wks}) with a dedicated 80-person India engineering hub under UK IP governance.`,
        priceRangeLocal: `${localMin} – ${localMax}${codeSuffix(cfg)}`,
        minNumericPrice: Math.round(sMin * cfg.rateMultiplier),
        maxNumericPrice: Math.round(sMax * cfg.rateMultiplier),
        timeline: b.wks,
        localComplianceLaws: cfg.complianceBodies,
        pricingRows: buildPricingRows(cfg, sMin, sMax),
        painPoints: [
          `Opaque agency proposals quoting 2–3x inflated ${cfg.currencyCode} estimates without itemized breakdowns`,
          "Hidden post-launch maintenance, QA, and cloud DevOps charges",
          `Confusion comparing onshore hires vs freelance marketplaces vs accountable engineering pods`,
        ],
        deliverables: [
          `Itemized ${cfg.currencyCode} milestone breakdown, with a cost calculator on this page`,
          "Full-stack architecture + automated QA + DevOps included inside fixed milestones",
          `Weekly live sprint demos overlapping ${cfg.overlapWindow}`,
        ],
        caseBlueprint: {
          title: `${cfg.shortName} Cost-Optimized ${b.name} Blueprint`,
          problem: `${asAdjective(cfg)} buyers evaluating whether to spend 6 months recruiting locally or ship in ${b.wks}.`,
          architecture: `Modular Next.js / Python / PostgreSQL core deployed in ${cfg.cloudRegion} to minimize cloud & engineering TCO.`,
          stack: ["Next.js", "Python / Node", "PostgreSQL", cfg.cloudRegion.split(" ")[1] || "AWS VPC"],
        },
        relatedSlugs: [
          "cost-to-build-ai-saas-mvp",
          "custom-erp-system-cost-2026",
          `${cfg.cities[0].key}-hub`,
          "healthcare-custom-software-development",
        ],
        faqs: [
          {
            question: `Why is SantoGe 50–65% more affordable than domestic ${asAdjective(cfg)} agencies?`,
            answer: `We operate an 80-person permanent engineering center in India paired with direct contracting—eliminating coastal office & multi-layer middleman markups while maintaining strict QA.`,
          },
          {
            question: `Can I calculate my exact ${cfg.currencyCode} budget before speaking with sales?`,
            answer: `Yes — use the interactive Build & Price Calculator directly on this page to unlock your itemized ${cfg.currencyCode} estimate.`,
          },
        ],
      })
    }
  }

  // 5. Matrix D: 8-10 Tier-2 Cities x 7 Focuses = 56-70 Pages per Country
  for (const city of cfg.cities) {
    for (const focus of MATRIX_D_FOCUSES) {
      const slug = `${city.key}-${focus.key}`
      const localMin = fmtMoney(cfg, focus.minUsd)
      const localMax = fmtMoney(cfg, focus.maxUsd)
      add({
        country: code,
        slug,
        matrix: "city-hub",
        badge: `${placeName(city)} · ${focus.label}`,
        metaTitle: clip(`${focus.label} ${city.name} ${cfg.shortName}`, 60),
        metaDescription: clipSentence(`${focus.label} for ${placeName(city)} businesses (${city.sectors.split(",")[0]}). ${localMin}–${localMax}${codeSuffix(cfg)}. Free 48h audit.`, 155),
        h1: `${"h1" in focus ? focus.h1 : focus.label} for ${placeName(city)} Businesses`,
        answerFirst: `${city.name} organizations across ${city.sectors} partner with SantoGe's 80-person engineering team to launch bespoke software, AI, and ERPs from ${localMin}${codeSuffix(cfg)} with ${cfg.overlapWindow}.`,
        priceRangeLocal: `${localMin} – ${localMax}${codeSuffix(cfg)}`,
        minNumericPrice: Math.round(focus.minUsd * cfg.rateMultiplier),
        maxNumericPrice: Math.round(focus.maxUsd * cfg.rateMultiplier),
        timeline: focus.wks,
        localComplianceLaws: cfg.complianceBodies,
        pricingRows: buildPricingRows(cfg, focus.minUsd, focus.maxUsd),
        painPoints: [
          city.pain,
          `Slow local hiring across ${city.name} delaying competitive product & AI releases`,
          `Urgent need for ${cfg.complianceBodies[0]} & reliable post-launch SLA support`,
        ],
        deliverables: [
          `Dedicated pod tuned to ${city.name}'s primary industries (${city.sectors})`,
          "Day-1 repo ownership + mutual NDA + weekly live milestone demos",
          "Optional Free 48-Hour Speed, Security & Code Audit on your live product",
        ],
        caseBlueprint: {
          title: `${placeName(city)} Sector Delivery Blueprint`,
          problem: city.pain,
          architecture: `Deployed in ${cfg.cloudRegion} serving ${city.sectors} with automated CI/CD & Playwright QA.`,
          stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "Flutter", "AI / RAG"],
        },
        relatedSlugs: [
          `${city.key}-hub`,
          `${city.key}-erp-development`,
          `${city.key}-ai-integration`,
          "cost-to-build-ai-saas-mvp",
        ],
        faqs: [
          {
            question: `How does ${city.name} collaboration work across timezones?`,
            answer: `${cfg.overlapWindow}. Your ${city.name} team joins live Slack/Teams standups daily while development progresses overnight.`,
          },
          {
            question: `What is typical ${cfg.currencyCode} budgeting in ${city.name}?`,
            answer: `Most ${city.name} projects start around ${localMin}–${localMax}${codeSuffix(cfg)}—compare it with the hiring cost benchmark on this page.`,
          },
        ],
      })
    }
  }

  // Merge legacy /us/* slugs cleanly for backward compatibility so 0 old URLs break
  if (code === "us") {
    for (const legacy of getAllUsPages()) {
      add({
        country: "us",
        slug: legacy.slug,
        matrix: legacy.category === "city-hub" || legacy.category === "city-focus" ? "city-hub" : "compliance-industry",
        badge: legacy.badge,
        metaTitle: legacy.metaTitle,
        metaDescription: legacy.metaDescription,
        h1: legacy.h1,
        answerFirst: legacy.answerFirst,
        priceRangeLocal: legacy.usdRange,
        minNumericPrice: 15000,
        maxNumericPrice: 75000,
        timeline: legacy.timeline,
        localComplianceLaws: cfg.complianceBodies,
        pricingRows: buildPricingRows(cfg, 15000, 75000),
        painPoints: legacy.painPoints,
        deliverables: legacy.deliverables,
        caseBlueprint: {
          title: legacy.caseBlueprint.title,
          problem: legacy.caseBlueprint.problem,
          architecture: legacy.architectureFocus,
          stack: legacy.caseBlueprint.stack,
        },
        relatedSlugs: legacy.relatedSlugs,
        faqs: legacy.faqs,
      })
    }
  }

  cachedByCountry[code] = pages
  return pages
}

export function getCountryPages(code: CountryCode): CountryProgrammaticPage[] {
  return buildCountryPages(code)
}

export function getCountryPageBySlug(code: CountryCode, slug: string): CountryProgrammaticPage | undefined {
  if (!cachedSlugMap[code]) {
    const pages = buildCountryPages(code)
    cachedSlugMap[code] = Object.fromEntries(pages.map((p) => [p.slug, p]))
  }
  return cachedSlugMap[code]?.[slug]
}

export function getAllCountryCodes(): CountryCode[] {
  return ["us", "uk", "ae", "ca", "au"]
}
