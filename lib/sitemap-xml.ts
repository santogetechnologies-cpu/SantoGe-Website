import { NextResponse } from "next/server"
import type { CountryCode } from "@/lib/global-seo-data"
import { CONTENT_UPDATED, getPrimaryPages } from "@/lib/seo-links"

export function buildUrlSetResponse(urls: { loc: string; priority: string; changefreq?: string }[]) {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${CONTENT_UPDATED}</lastmod><changefreq>${u.changefreq || "weekly"}</changefreq><priority>${u.priority}</priority></url>`,
    ),
    "</urlset>",
  ].join("\n")

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}

export function buildCountrySitemapResponse(code: CountryCode) {
  const pages = getPrimaryPages(code)
  return buildUrlSetResponse([
    { loc: `https://santoge.com/${code}`, priority: "0.95" },
    ...pages.map((p) => ({
      loc: `https://santoge.com/${code}/${p.slug}`,
      priority: p.matrix === "flagship" || p.matrix === "compliance-industry" ? "0.9" : "0.85",
    })),
  ])
}
