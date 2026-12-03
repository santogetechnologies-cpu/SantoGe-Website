export const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "yopmail.com",
  "10minutemail.com",
  "throwawaymail.com",
  "trashmail.com",
  "getnada.com",
  "fakeinbox.com",
  "sharklasers.com",
  "dispostable.com",
  "maildrop.cc",
  "temp-mail.org",
  "mohmal.com",
])

export function isDisposableEmail(email: string): boolean {
  const parts = email.trim().toLowerCase().split("@")
  if (parts.length !== 2) return false
  return DISPOSABLE_DOMAINS.has(parts[1])
}

export function detectCountryFromBrowser(): string {
  if (typeof window === "undefined") return "United Kingdom"
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""
    if (tz.startsWith("America/Toronto") || tz.startsWith("America/Vancouver") || tz.startsWith("America/Edmonton") || tz.startsWith("America/Halifax")) {
      return "Canada"
    }
    if (tz.startsWith("America/")) return "United States"
    if (tz === "Europe/London") return "United Kingdom"
    if (tz.startsWith("Europe/")) return "Europe"
    if (tz.startsWith("Australia/")) return "Australia"
    if (tz === "Asia/Dubai" || tz === "Asia/Abu_Dhabi") return "UAE"
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "India"
  } catch {
    // ignore timezone errors
  }
  return "United Kingdom"
}

export function getStoredUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {}
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "msclkid"]
  const params = new URLSearchParams(window.location.search)
  const out: Record<string, string> = {}

  keys.forEach((key) => {
    const fromUrl = params.get(key)
    if (fromUrl) {
      out[key] = fromUrl
      try {
        sessionStorage.setItem(`sg_${key}`, fromUrl)
      } catch {
        // ignore storage restrictions
      }
    } else {
      try {
        const cached = sessionStorage.getItem(`sg_${key}`)
        if (cached) out[key] = cached
      } catch {
        // ignore
      }
    }
  })

  return out
}

export function trackConversionEvent(
  eventName: "generate_lead" | "book_call" | "click_whatsapp" | "click_phone" | "cost_estimate",
  params?: Record<string, string | number>,
) {
  if (typeof window === "undefined") return
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    clarity?: (cmd: string, ...args: unknown[]) => void
  }

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, {
      page_path: window.location.pathname,
      ...params,
    })
  }
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: eventName,
      page_path: window.location.pathname,
      ...params,
    })
  }
  if (typeof w.clarity === "function") {
    w.clarity("event", eventName)
  }
}
