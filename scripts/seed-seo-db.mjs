/**
 * Batch Seeder for `public.seo_pages` in Supabase / PostgreSQL.
 * Pulls live sitemap slugs or local country datasets and upserts in 200-row batches.
 * Usage:
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/seed-seo-db.mjs
 */

const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "")
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || ""

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.")
  process.exit(1)
}

async function upsertBatch(rows) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/seo_pages?on_conflict=country,slug`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(rows),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Supabase upsert error (${res.status}): ${err}`)
  }
}

async function main() {
  // Fetch generated URLs cleanly from running Next server or exported dataset endpoint
  const baseUrl = process.env.SITE_URL || "https://santoge.com"
  const res = await fetch(`${baseUrl}/api/seo-export`)
  if (!res.ok) {
    throw new Error(`Could not fetch ${baseUrl}/api/seo-export (${res.status}). Start the server or pass SITE_URL.`)
  }
  const { pages } = await res.json()
  console.log(`Loaded ${pages.length} programmatic records to seed into Supabase seo_pages...`)

  const chunkSize = 200
  for (let i = 0; i < pages.length; i += chunkSize) {
    const batch = pages.slice(i, i + chunkSize).map((p, idx) => ({
      country: p.country,
      slug: p.slug,
      matrix: p.matrix,
      priority_rank: p.matrix === "flagship" ? i + idx + 1 : p.matrix === "compliance-industry" ? 200 + i + idx : 500 + i + idx,
      is_published: true,
      badge: p.badge,
      meta_title: p.metaTitle,
      meta_description: p.metaDescription,
      h1: p.h1,
      answer_first: p.answerFirst,
      price_range_local: p.priceRangeLocal,
      min_numeric_price: p.minNumericPrice,
      max_numeric_price: p.maxNumericPrice,
      timeline: p.timeline,
      local_compliance_laws: p.localComplianceLaws,
      pricing_rows: p.pricingRows,
      pain_points: p.painPoints,
      deliverables: p.deliverables,
      case_blueprint: p.caseBlueprint,
      related_slugs: p.relatedSlugs,
      faqs: p.faqs,
    }))
    await upsertBatch(batch)
    console.log(`Upserted ${Math.min(i + chunkSize, pages.length)}/${pages.length}`)
  }
  console.log("Done seeding seo_pages!")
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
