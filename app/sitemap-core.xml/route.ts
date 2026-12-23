import { buildUrlSetResponse } from "@/lib/sitemap-xml"
import { compareData } from "@/lib/compare-data"
import { buyerGuides } from "@/lib/blog-data"
import { nicheDetails } from "@/lib/niches-data"
import { solutionsData } from "@/lib/solutions-data"
import { techPractices } from "@/lib/tech-data"
import { caseStudies } from "@/lib/case-studies-data"

export function GET() {
  const staticCore = [
    "https://santoge.com",
    "https://santoge.com/services",
    "https://santoge.com/services/custom-software-development",
    "https://santoge.com/services/ai-integration",
    "https://santoge.com/services/custom-ai-development",
    "https://santoge.com/services/erp-development",
    "https://santoge.com/services/web-app-development",
    "https://santoge.com/services/mobile-app-development",
    "https://santoge.com/services/saas-mvp-development",
    "https://santoge.com/services/cloud-devops",
    "https://santoge.com/services/ui-ux-design",
    "https://santoge.com/services/qa-testing",
    "https://santoge.com/services/maintenance-support",
    "https://santoge.com/services-industries",
    "https://santoge.com/industries",
    "https://santoge.com/hire-developers",
    "https://santoge.com/hire-developers/ai-ml-engineers",
    "https://santoge.com/hire-developers/python-developers",
    "https://santoge.com/hire-developers/react-developers",
    "https://santoge.com/hire-developers/nodejs-developers",
    "https://santoge.com/hire-developers/flutter-developers",
    "https://santoge.com/hire-developers/dedicated-team",
    "https://santoge.com/solutions",
    ...solutionsData.map((s) => `https://santoge.com/solutions/${s.slug}`),
    "https://santoge.com/niches",
    ...nicheDetails.map((n) => `https://santoge.com/niches/${n.slug}`),
    "https://santoge.com/tech",
    ...techPractices.map((t) => `https://santoge.com/tech/${t.slug}`),
    "https://santoge.com/compare",
    ...compareData.map((c) => `https://santoge.com/compare/${c.slug}`),
    "https://santoge.com/case-studies",
    ...caseStudies.map((cs) => `https://santoge.com/case-studies/${cs.slug}`),
    "https://santoge.com/reports/global-it-outsourcing-cost-index-2026",
    "https://santoge.com/tools",
    "https://santoge.com/tools/json-ld-schema-generator",
    "https://santoge.com/tools/aws-vs-azure-cost-estimator",
    "https://santoge.com/tools/compliance-readiness-checklist",
    "https://santoge.com/cost-estimator",
    "https://santoge.com/roi-calculator",
    "https://santoge.com/rfp-scope-generator",
    "https://santoge.com/free-architecture-audit",
    "https://santoge.com/project-readiness-quiz",
    "https://santoge.com/pricing",
    "https://santoge.com/how-we-work",
    "https://santoge.com/security-compliance",
    "https://santoge.com/why-santoge",
    "https://santoge.com/about",
    "https://santoge.com/careers",
    "https://santoge.com/contact",
    "https://santoge.com/request-demo",
    "https://santoge.com/privacy",
    "https://santoge.com/terms",
    "https://santoge.com/eu",
    "https://santoge.com/eu-dach",
    "https://santoge.com/eu-nordics",
    "https://santoge.com/eu-benelux",
    "https://santoge.com/blog",
    // older posts are noindex, so they stay out
    ...buyerGuides.map((p) => `https://santoge.com/blog/${p.slug}`),
  ]

  return buildUrlSetResponse(
    staticCore.map((loc) => ({
      loc,
      priority: loc.includes("/reports/") || loc.includes("/tools") || loc.includes("/compare/") || loc.includes("/solutions/") ? "0.9" : "0.85",
    })),
  )
}
