import { getCountryPageBySlug } from "@/lib/global-seo-data"
import { isValidCountryCode } from "@/lib/seo-repository"
import { renderPageArt } from "@/lib/page-art"

/** /art/<page path>.svg : the illustration for that page (see lib/page-art.ts) */
export function GET(_req: Request, { params }: { params: { path: string[] } }) {
  const joined = params.path.join("/")
  if (!/^[a-z0-9/-]{1,160}\.svg$/.test(joined)) return new Response("Not found", { status: 404 })

  const system = joined.endsWith("--system.svg")
  const path = `/${joined.slice(0, system ? -12 : -4)}`
  const [first, slug] = path.split("/").filter(Boolean)
  const page = slug && isValidCountryCode(first) ? getCountryPageBySlug(first, slug) : undefined

  return new Response(renderPageArt(path, { isCity: page?.matrix === "city-hub", title: page?.h1, system }), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
