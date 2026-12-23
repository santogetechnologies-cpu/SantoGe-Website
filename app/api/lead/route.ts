import { BOOKING_URL } from "@/lib/booking"
import { NextResponse } from "next/server"
import { isDisposableEmail } from "@/lib/analytics"

export interface LeadPayload {
  service?: string
  budget?: string
  timeline?: string
  name?: string
  email?: string
  company?: string
  country?: string
  message?: string
  attachmentName?: string
  phone?: string
  ndaRequested?: boolean
  landingPage?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  turnstileToken?: string
  website_hp?: string
  formType?: string
  estimateRange?: string
}

/** Limits repeat posts from one address. Kept in memory, so it is a brake on floods, not a guarantee. */
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 8
const recent = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  if (recent.size > 5000) recent.clear()
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(ip, hits)
  return hits.length > MAX_PER_WINDOW
}

/** Trims every text field to a sane length; only the message may be long. */
function tidy(raw: unknown): LeadPayload {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries((raw || {}) as Record<string, unknown>)) {
    if (typeof v === "string") out[k] = k === "message" ? v.slice(0, 5000) : v.replace(/[\r\n]+/g, " ").slice(0, 300)
    else if (typeof v === "boolean") out[k] = v
  }
  return out as LeadPayload
}

export async function POST(request: Request) {
  try {
    const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim()
    if (ip && tooMany(ip)) {
      return NextResponse.json({ success: false, message: "Too many requests. Please try again in a few minutes." }, { status: 429 })
    }
    const data = tidy(await request.json())

    if (data.website_hp && data.website_hp.trim().length > 0) {
      return NextResponse.json({ success: true, filtered: true })
    }

    const name = (data.name || "").trim() || "Executive Prospect"
    const email = (data.email || "").trim()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid work email address." },
        { status: 400 },
      )
    }

    if (isDisposableEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Disposable email addresses are blocked. Please use your business email." },
        { status: 400 },
      )
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY
    if (turnstileSecret && data.turnstileToken) {
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: turnstileSecret, response: data.turnstileToken }),
      })
      const verifyJson = (await verifyRes.json()) as { success?: boolean }
      if (!verifyJson.success) {
        return NextResponse.json({ success: false, message: "Verification check failed." }, { status: 400 })
      }
    }

    const submittedAt = new Date().toISOString()
    const leadRecord = {
      submittedAt,
      formType: data.formType || "multi_step_enquiry",
      service: data.service || "Custom Software / General",
      budget: data.budget || "Not specified",
      timeline: data.timeline || "Not specified",
      name,
      email,
      company: data.company || "Not provided",
      country: data.country || "Unknown",
      // kept inside the message so an existing "leads" table needs no new column
      message: [data.phone ? `Phone/WhatsApp: ${data.phone}` : "", data.message || ""].filter(Boolean).join("\n"),
      attachmentName: data.attachmentName || "None",
      ndaRequested: Boolean(data.ndaRequested),
      estimateRange: data.estimateRange || "N/A",
      landingPage: data.landingPage || "Unknown",
      utmSource: data.utmSource || "direct",
      utmMedium: data.utmMedium || "",
      utmCampaign: data.utmCampaign || "",
    }

    const tasks: Promise<boolean>[] = []

    // High-volume Resend API email delivery (connect RESEND_API_KEY in Vercel for 3,000+/month)
    const resendKey = process.env.RESEND_API_KEY
    const leadRecipients = (process.env.LEAD_NOTIFY_EMAILS || "hello@santoge.com")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)

    if (resendKey && leadRecipients.length > 0) {
      const fromAddr = process.env.RESEND_FROM_EMAIL || "leads@santoge.com"
      tasks.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: `SantoGe Leads <${fromAddr}>`,
            to: leadRecipients,
            reply_to: leadRecord.email,
            subject: `[Lead · ${leadRecord.country}] ${leadRecord.service} (${leadRecord.budget}) — ${leadRecord.name}`,
            text: Object.entries(leadRecord)
              .map(([k, v]) => `${k}: ${String(v)}`)
              .join("\n"),
          }),
        })
          .then((r) => r.ok)
          .catch(() => false),
      )

      tasks.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: `SantoGe Engineering <${fromAddr}>`,
            to: [leadRecord.email],
            subject: `Received: Your ${leadRecord.service} enquiry — SantoGe Technologies`,
            text: `Hi ${leadRecord.name},\n\nThank you for contacting SantoGe Technologies (UK & India studio with an 80-person engineering delivery centre in India).\n\n${leadRecord.ndaRequested ? "We have prepared your request for a Mutual NDA first.\n\n" : ""}Book a discovery call: ${BOOKING_URL}\n\nBest regards,\nSantoGe Technologies\nhttps://santoge.com/services`,
          }),
        })
          .then((r) => r.ok)
          .catch(() => false),
      )
    }

    // Supabase DB persistence (optional env vars)
    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (supabaseUrl && supabaseServiceKey) {
      tasks.push(
        fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads`, {
          method: "POST",
          headers: {
            apikey: supabaseServiceKey,
            Authorization: `Bearer ${supabaseServiceKey}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(leadRecord),
        })
          .then((r) => r.ok)
          .catch(() => false),
      )
    }

    // Optional CRM / Sheet / Slack / WhatsApp webhooks
    const webhooks = [
      process.env.GOOGLE_SHEET_WEBHOOK_URL,
      process.env.CRM_WEBHOOK_URL,
      process.env.WHATSAPP_WEBHOOK_URL,
    ].filter(Boolean) as string[]

    for (const url of webhooks) {
      tasks.push(
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadRecord),
        })
          .then((r) => r.ok)
          .catch(() => false),
      )
    }

    if (process.env.SLACK_WEBHOOK_URL) {
      tasks.push(
        fetch(process.env.SLACK_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: `*New Lead (${leadRecord.country})* | *${leadRecord.service}* (${leadRecord.budget})\n${leadRecord.name} (${leadRecord.email}) · ${leadRecord.company} | NDA: ${leadRecord.ndaRequested ? "Yes" : "No"} | Page: ${leadRecord.landingPage}\n${leadRecord.message}`,
          }),
        })
          .then((r) => r.ok)
          .catch(() => false),
      )
    }

    const results = await Promise.all(tasks)
    const deliveredServerSide = results.some(Boolean)

    return NextResponse.json({
      success: true,
      deliveredServerSide,
    })
  } catch {
    return NextResponse.json(
      { success: false, message: "Server error recording enquiry." },
      { status: 500 },
    )
  }
}
