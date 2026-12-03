import { buildCountrySitemapResponse } from "@/lib/sitemap-xml"
export function GET() {
  return buildCountrySitemapResponse("us")
}
