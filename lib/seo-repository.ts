import {
  COUNTRY_CONFIGS,
  type CountryCode,
  type CountryProgrammaticPage,
  getAllCountryCodes,
  getCountryPageBySlug,
  getCountryPages,
} from "@/lib/global-seo-data"

export const VALID_COUNTRY_SET = new Set<string>(getAllCountryCodes())
export const MAX_STATIC_PAGES_TOTAL = 2500
export const MAX_STATIC_PAGES_PER_COUNTRY = Math.floor(MAX_STATIC_PAGES_TOTAL / 5) // 500 per country = 2,500 build cap
export const ISR_REVALIDATE_SECONDS = 86400 // 24-hour On-Demand ISR cache on Edge CDN

export function isValidCountryCode(code: string): code is CountryCode {
  return VALID_COUNTRY_SET.has(code)
}

interface SupabaseSeoRow {
  country: CountryCode
  slug: string
  matrix: CountryProgrammaticPage["matrix"]
  badge: string
  meta_title: string
  meta_description: string
  h1: string
  answer_first: string
  price_range_local: string
  min_numeric_price: number
  max_numeric_price: number
  timeline: string
  local_compliance_laws: string[]
  pricing_rows: CountryProgrammaticPage["pricingRows"]
  pain_points: string[]
  deliverables: string[]
  case_blueprint: CountryProgrammaticPage["caseBlueprint"]
  related_slugs: string[]
  faqs: CountryProgrammaticPage["faqs"]
}

function getSupabaseRestConfig(): { url: string; key: string } | null {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "")
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
  if (!url || !key) return null
  return { url, key }
}

function mapRowToPage(row: SupabaseSeoRow): CountryProgrammaticPage {
  return {
    country: row.country,
    slug: row.slug,
    matrix: row.matrix,
    badge: row.badge,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    h1: row.h1,
    answerFirst: row.answer_first,
    priceRangeLocal: row.price_range_local,
    minNumericPrice: row.min_numeric_price,
    maxNumericPrice: row.max_numeric_price,
    timeline: row.timeline,
    localComplianceLaws: Array.isArray(row.local_compliance_laws) ? row.local_compliance_laws : [],
    pricingRows: Array.isArray(row.pricing_rows) ? row.pricing_rows : [],
    painPoints: Array.isArray(row.pain_points) ? row.pain_points : [],
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    caseBlueprint: row.case_blueprint || { title: row.badge, problem: "", architecture: "", stack: [] },
    relatedSlugs: Array.isArray(row.related_slugs) ? row.related_slugs : [],
    faqs: Array.isArray(row.faqs) ? row.faqs : [],
  }
}

/**
 * Fetches a country landing page from Supabase PostgreSQL (cached 24h via Next ISR)
 * and transparently falls back to structured module data if DB env vars are not yet connected.
 */
export async function getSeoPage(country: CountryCode, slug: string): Promise<CountryProgrammaticPage | undefined> {
  const db = getSupabaseRestConfig()
  if (db) {
    try {
      const endpoint = `${db.url}/rest/v1/seo_pages?country=eq.${encodeURIComponent(country)}&slug=eq.${encodeURIComponent(slug)}&is_published=eq.true&limit=1`
      const res = await fetch(endpoint, {
        headers: {
          apikey: db.key,
          Authorization: `Bearer ${db.key}`,
        },
        next: { revalidate: ISR_REVALIDATE_SECONDS },
      })
      if (res.ok) {
        const rows = (await res.json()) as SupabaseSeoRow[]
        if (rows[0]) return mapRowToPage(rows[0])
      }
    } catch {
      // Fallback cleanly to local dataset so Edge requests never fail if DB blips
    }
  }

  return getCountryPageBySlug(country, slug)
}

/**
 * Returns ONLY top N money slugs per country (capped at 2,500 across 5 countries)
 * for compile-time static generation. Remaining 10k-500k+ slugs render cleanly via On-Demand ISR.
 */
export async function getStaticBuildSlugsForCountry(
  country: CountryCode,
  limit = MAX_STATIC_PAGES_PER_COUNTRY,
): Promise<string[]> {
  const db = getSupabaseRestConfig()
  if (db) {
    try {
      const endpoint = `${db.url}/rest/v1/seo_pages?select=slug&country=eq.${encodeURIComponent(country)}&is_published=eq.true&order=priority_rank.asc&limit=${limit}`
      const res = await fetch(endpoint, {
        headers: {
          apikey: db.key,
          Authorization: `Bearer ${db.key}`,
        },
      })
      if (res.ok) {
        const rows = (await res.json()) as { slug: string }[]
        if (rows.length > 0) return rows.map((r) => r.slug)
      }
    } catch {
      // fallback below
    }
  }

  return getCountryPages(country)
    .slice(0, limit)
    .map((p) => p.slug)
}

/**
 * Automated Cross-Country hreflang Cross-Linking:
 * Checks whether an equivalent slug exists across /us/, /uk/, /ae/, /ca/, /au/
 * and emits exact matching regional alternates + x-default without orphaned links.
 */
export async function getEquivalentCountryHreflangs(
  currentCountry: CountryCode,
  slug: string,
): Promise<Record<string, string>> {
  const matchingCountries = new Set<CountryCode>([currentCountry])
  const db = getSupabaseRestConfig()

  if (db) {
    try {
      const endpoint = `${db.url}/rest/v1/seo_pages?select=country&slug=eq.${encodeURIComponent(slug)}&is_published=eq.true`
      const res = await fetch(endpoint, {
        headers: {
          apikey: db.key,
          Authorization: `Bearer ${db.key}`,
        },
        next: { revalidate: ISR_REVALIDATE_SECONDS },
      })
      if (res.ok) {
        const rows = (await res.json()) as { country: CountryCode }[]
        rows.forEach((r) => {
          if (isValidCountryCode(r.country)) matchingCountries.add(r.country)
        })
      }
    } catch {
      // merge local dataset fallback below
    }
  }

  for (const code of getAllCountryCodes()) {
    if (getCountryPageBySlug(code, slug)) {
      matchingCountries.add(code)
    }
  }

  const languages: Record<string, string> = {}
  for (const code of getAllCountryCodes()) {
    if (matchingCountries.has(code)) {
      const cfg = COUNTRY_CONFIGS[code]
      languages[cfg.hreflang] = `https://santoge.com/${code}/${slug}`
    }
  }

  // x-default prefers /us/<slug> when universal, or current country canonical when geo-specific
  const defaultCode: CountryCode = matchingCountries.has("us") ? "us" : currentCountry
  languages["x-default"] = `https://santoge.com/${defaultCode}/${slug}`

  return languages
}
