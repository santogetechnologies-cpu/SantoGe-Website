"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Globe, MessageCircle, Phone } from "lucide-react"
import type { CountryCode } from "@/lib/global-seo-data"
import { trackConversionEvent } from "@/lib/analytics"

interface GeoMeta {
  code: CountryCode
  flag: string
  label: string
  currency: string
  tzName: string
  iana: string
  overlap: string
  virtualPhone?: string
}

const GEO_META: Record<CountryCode, GeoMeta> = {
  us: {
    code: "us",
    flag: "US",
    label: "USA",
    currency: "USD ($)",
    tzName: "EST",
    iana: "America/New_York",
    overlap: "08:00 AM–12:30 PM EST live overlap",
    virtualPhone: process.env.NEXT_PUBLIC_US_PHONE,
  },
  uk: {
    code: "uk",
    flag: "UK",
    label: "United Kingdom",
    currency: "GBP (£)",
    tzName: "GMT",
    iana: "Europe/London",
    overlap: "08:30 AM–02:30 PM UK overlap",
    virtualPhone: process.env.NEXT_PUBLIC_UK_PHONE,
  },
  ae: {
    code: "ae",
    flag: "UAE",
    label: "UAE & Dubai",
    currency: "AED",
    tzName: "GST",
    iana: "Asia/Dubai",
    overlap: "09:00 AM–04:30 PM GST overlap",
    virtualPhone: process.env.NEXT_PUBLIC_AE_PHONE,
  },
  ca: {
    code: "ca",
    flag: "CA",
    label: "Canada",
    currency: "CAD (CA$)",
    tzName: "EST",
    iana: "America/Toronto",
    overlap: "08:00 AM–12:30 PM Toronto overlap",
    virtualPhone: process.env.NEXT_PUBLIC_CA_PHONE,
  },
  au: {
    code: "au",
    flag: "AU",
    label: "Australia",
    currency: "AUD (A$)",
    tzName: "AEST",
    iana: "Australia/Sydney",
    overlap: "12:00 PM–05:30 PM AEST overlap",
    virtualPhone: process.env.NEXT_PUBLIC_AU_PHONE,
  },
}

function detectTimezoneFallback(): CountryCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""
    if (tz.startsWith("Europe/London")) return "uk"
    if (tz === "Asia/Dubai" || tz === "Asia/Abu_Dhabi") return "ae"
    if (tz.startsWith("Australia/")) return "au"
    if (tz.startsWith("America/Toronto") || tz.startsWith("America/Vancouver") || tz.startsWith("America/Edmonton")) return "ca"
  } catch {
    // ignore
  }
  return "us"
}

export default function NonHomeGeoTopBar() {
  const pathname = usePathname()
  const [country, setCountry] = useState<CountryCode>("us")
  const [localTime, setLocalTime] = useState("")

  useEffect(() => {
    if (pathname === "/") return
    // URL folder always wins first when visitor views /us, /uk, /ae, /ca, /au
    const seg = pathname.split("/").filter(Boolean)[0]
    if (seg === "us" || seg === "uk" || seg === "ca" || seg === "au") {
      setCountry(seg)
      return
    }
    if (seg === "ae" || seg === "uae") {
      setCountry("ae")
      return
    }

    let cancelled = false
    fetch("/api/geo")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { country?: CountryCode; detectedHeader?: string } | null) => {
        if (cancelled) return
        if (data?.country && data.detectedHeader !== "fallback") {
          setCountry(data.country)
        } else {
          setCountry(detectTimezoneFallback())
        }
      })
      .catch(() => {
        if (!cancelled) setCountry(detectTimezoneFallback())
      })

    return () => {
      cancelled = true
    }
  }, [pathname])

  useEffect(() => {
    if (pathname === "/") return
    try {
      const t = new Intl.DateTimeFormat("en-US", {
        timeZone: GEO_META[country].iana,
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date())
      setLocalTime(`${t} ${GEO_META[country].tzName}`)
    } catch {
      setLocalTime(GEO_META[country].tzName)
    }
  }, [country, pathname])

  // Strict Homepage Safety
  if (pathname === "/") return null

  const meta = GEO_META[country]
  const displayPhone = meta.virtualPhone || "+91 7708807942"
  const telHref = `tel:${displayPhone.replace(/[^+\d]/g, "")}`

  return (
    <div className="w-full bg-[#111111] text-[#FAFAF7] border-b border-black/15 px-4 py-2 text-[11px] sm:text-xs tracking-wide">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#e01e1e] animate-pulse" aria-hidden="true" />
            <Globe className="w-3.5 h-3.5 text-white/75" />
            <span>{meta.label} Desk · {meta.currency}</span>
          </span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <span className="text-white/85 hidden md:inline">
            {localTime ? `${localTime} · ` : ""}{meta.overlap}
          </span>
          <span className="text-white/40 hidden lg:inline">|</span>
          <span className="text-white/75 hidden lg:inline">UK-Registered · 80+ In-House Engineers</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={telHref}
            onClick={() => trackConversionEvent("click_phone", { placement: "non_home_geo_topbar", country: meta.code })}
            className="inline-flex items-center gap-1 text-white/90 hover:text-white font-mono"
          >
            <Phone className="w-3 h-3 text-[#ff6b8b]" />
            <span>{displayPhone}</span>
          </a>
          <a
            href={`https://wa.me/917708807942?text=${encodeURIComponent(`Hi SantoGe ${meta.label} Desk, I need a software/AI project estimate in ${meta.currency}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent("click_whatsapp", { placement: "non_home_geo_topbar", country: meta.code })}
            className="hidden sm:inline-flex items-center gap-1 text-[#4ade80] hover:text-white font-medium"
          >
            <MessageCircle className="w-3 h-3" /> WhatsApp
          </a>
          <Link
            href="/free-architecture-audit"
            className="text-[#ff6b8b] hover:text-white font-semibold underline underline-offset-2"
          >
            Free 48h Audit →
          </Link>
        </div>
      </div>
    </div>
  )
}
