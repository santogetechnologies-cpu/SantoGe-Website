/** Top-level pages whose layout has no breadcrumb data of its own. */
const NAMES: Record<string, string> = {
  "/services": "Services", "/services-industries": "Capabilities", "/industries": "Industries", "/hire-developers": "Hire developers",
  "/tools": "Free tools", "/reports/global-it-outsourcing-cost-index-2026": "2026 cost index", "/cost-estimator": "Cost estimator",
  "/roi-calculator": "ROI calculator", "/rfp-scope-generator": "RFP generator", "/project-readiness-quiz": "Readiness quiz",
  "/free-architecture-audit": "Free architecture audit", "/pricing": "Pricing", "/how-we-work": "How we work",
  "/security-compliance": "Security and compliance", "/why-santoge": "Why SantoGe", "/careers": "Careers", "/request-demo": "Request a demo",
  "/privacy": "Privacy policy", "/terms": "Terms", "/blog": "Buyer guides", "/us": "United States", "/uk": "United Kingdom",
  "/ae": "United Arab Emirates", "/ca": "Canada", "/au": "Australia", "/eu-dach": "DACH", "/eu-nordics": "Nordics", "/eu-benelux": "Benelux",
}

export function breadcrumbFor(path: string) {
  const name = NAMES[path]
  if (!name) return null
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://santoge.com" },
      { "@type": "ListItem", position: 2, name, item: `https://santoge.com${path}` },
    ],
  }
}
