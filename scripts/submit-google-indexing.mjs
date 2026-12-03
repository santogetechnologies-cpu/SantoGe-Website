/**
 * Google Indexing API v3 Batch Submitter for Country Sitemaps
 * Usage:
 *   Set GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY (from your Google Cloud Indexing API Service Account)
 *   Run: node scripts/submit-google-indexing.mjs https://santoge.com/sitemap-us.xml
 */

import crypto from "node:crypto"

const SITEMAP_URL = process.argv[2] || "https://santoge.com/sitemap-us.xml"
const CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL
const PRIVATE_KEY = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n")

if (!CLIENT_EMAIL || !PRIVATE_KEY) {
  console.error("Missing GOOGLE_CLIENT_EMAIL or GOOGLE_PRIVATE_KEY environment variables.")
  process.exit(1)
}

function base64url(input) {
  return Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
}

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))
  const claim = base64url(
    JSON.stringify({
      iss: CLIENT_EMAIL,
      scope: "https://www.googleapis.com/auth/indexing",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  )
  const unsigned = `${header}.${claim}`
  const sign = crypto.createSign("RSA-SHA256")
  sign.update(unsigned)
  const signature = sign.sign(PRIVATE_KEY, "base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
  const jwt = `${unsigned}.${signature}`

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  })
  const data = await res.json()
  if (!data.access_token) throw new Error(`Token error: ${JSON.stringify(data)}`)
  return data.access_token
}

async function main() {
  const xml = await fetch(SITEMAP_URL).then((r) => r.text())
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  console.log(`Found ${locs.length} URLs in ${SITEMAP_URL}. Obtaining Google token...`)
  const token = await getAccessToken()

  // Google Indexing API default quota is ~200/day; batch safely
  const batch = locs.slice(0, 190)
  let ok = 0
  for (const url of batch) {
    const r = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url, type: "URL_UPDATED" }),
    })
    if (r.ok) ok++
    else console.warn(`Failed (${r.status}): ${url}`)
  }
  console.log(`Submitted ${ok}/${batch.length} URLs to Google Indexing API.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
