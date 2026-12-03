import { NextResponse } from "next/server"
import { getAllCountryCodes, getCountryPages } from "@/lib/global-seo-data"

export async function GET(request: Request) {
  const token = process.env.SEO_EXPORT_TOKEN
  if (token) {
    const auth = request.headers.get("authorization") || ""
    if (auth !== `Bearer ${token}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
  }

  const pages = getAllCountryCodes().flatMap((code) => getCountryPages(code))
  return NextResponse.json({ count: pages.length, pages })
}
