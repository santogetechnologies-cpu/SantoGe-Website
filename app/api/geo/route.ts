import { NextResponse } from "next/server"
import type { CountryCode } from "@/lib/global-seo-data"

export const dynamic = "force-dynamic"

const ISO_MAP: Record<string, CountryCode> = {
  US: "us",
  GB: "uk",
  UK: "uk",
  AE: "ae",
  CA: "ca",
  AU: "au",
}

export async function GET(request: Request) {
  const headers = request.headers
  const rawCountry = (
    headers.get("x-vercel-ip-country") ||
    headers.get("cf-ipcountry") ||
    headers.get("x-country-code") ||
    ""
  ).toUpperCase()

  let country: CountryCode = ISO_MAP[rawCountry] || "us"
  if (!ISO_MAP[rawCountry]) {
    const lang = (headers.get("accept-language") || "").toLowerCase()
    if (lang.includes("en-gb")) country = "uk"
    else if (lang.includes("en-ae") || lang.includes("ar-ae")) country = "ae"
    else if (lang.includes("en-ca") || lang.includes("fr-ca")) country = "ca"
    else if (lang.includes("en-au")) country = "au"
  }

  return NextResponse.json({
    country,
    detectedHeader: rawCountry || "fallback",
  })
}
