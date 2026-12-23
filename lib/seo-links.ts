import { getAllCountryCodes, getCountryPageBySlug, getCountryPages, type CountryCode, type CountryProgrammaticPage } from "@/lib/global-seo-data"

/** Date of the last site-wide content change, used as <lastmod>. Update it when page content really changes. */
export const CONTENT_UPDATED = "2026-12-22"

/**
 * A few generated pages say almost the same as a sibling (88-97% identical text) and
 * would compete with it in search. They stay online but name the sibling as canonical,
 * and are left out of sitemaps, directories and related links.
 */
const TWINS: [RegExp, string][] = [
  [/^(.+)-cost-breakdown$/, "$1-cost-2026"],
  [/^(.+)-consulting$/, "$1-development-company"],
  [/^dedicated-(.+)-team$/, "hire-$1-developers"],
]

export function primarySlug(code: CountryCode, slug: string): string {
  for (const [from, to] of TWINS) {
    if (!from.test(slug)) continue
    const target = slug.replace(from, to)
    if (getCountryPageBySlug(code, target)) return target
  }
  return slug
}

export const isPrimary = (code: CountryCode, slug: string) => primarySlug(code, slug) === slug

const primaryCache: Partial<Record<CountryCode, CountryProgrammaticPage[]>> = {}
export function getPrimaryPages(code: CountryCode): CountryProgrammaticPage[] {
  return (primaryCache[code] ??= getCountryPages(code).filter((p) => isPrimary(code, p.slug)))
}

/**
 * Hand-picked related pages first, then the nearest pages of the same kind. Neighbours
 * are taken in a ring, so every page is linked from at least six others.
 */
export function getRelatedPages(code: CountryCode, page: CountryProgrammaticPage): CountryProgrammaticPage[] {
  const all = getPrimaryPages(code)
  const own = primarySlug(code, page.slug)
  const out = new Map<string, CountryProgrammaticPage>()
  const add = (p?: CountryProgrammaticPage) => p && p.slug !== own && p.slug !== page.slug && out.set(p.slug, p)

  const ring = all.filter((p) => p.matrix === page.matrix)
  const i = ring.findIndex((p) => p.slug === own)
  if (i >= 0) for (const d of [1, -1, 2, -2, 3, -3]) add(ring[(i + d + ring.length) % ring.length])
  for (const s of page.relatedSlugs) add(all.find((p) => p.slug === primarySlug(code, s)))
  return [...out.values()]
}

/** The same service in the other countries. */
export function getOtherCountryPages(code: CountryCode, slug: string) {
  return getAllCountryCodes()
    .filter((c) => c !== code)
    .flatMap((c) => {
      const p = getCountryPageBySlug(c, slug)
      return p && isPrimary(c, slug) ? [{ code: c, page: p }] : []
    })
}
