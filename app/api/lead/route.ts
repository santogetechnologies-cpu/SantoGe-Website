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
  ndaRequested?: boolean
  landingPage?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  turnstileToken?: string
  website_hp?: string // honeypot
  formType?: string
  estimateRange?: string
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as LeadPayload

    // 1. Honeypot anti-spam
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
        { success: false, message: "Disposable email addresses are blocked. Please use your business or standard email." },
        { status: 400 },
      )
    }

    // 2. Optional Cloudflare Turnstile enforcement
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY
    if (turnstileSecret) {
      if (!data.turnstileToken) {
        return NextResponse.json(
          { success: false, message: "Please complete the verification check before submitting." },
          { status: 400 },
        )
      }
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: data.turnstileToken,
        }),
      })
      const verifyJson = (await verifyRes.json()) as { success?: boolean }
      if (!verifyJson.success) {
        return NextResponse.json(
          { success: false, message: "Verification check failed. Please retry." },
          { status: 400 },
        )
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
      message: data.message || "",
      attachmentName: data.attachmentName || "None",
      ndaRequested: Boolean(data.ndaRequested),
      estimateRange: data.estimateRange || "N/A",
      landingPage: data.landingPage || "Unknown",
      utmSource: data.utmSource || "direct",
      utmMedium: data.utmMedium || "",
      utmCampaign: data.utmCampaign || "",
    }

    const deliveryErrors: string[] = []
    const tasks: Promise<void>[] = []

    // A. High-volume primary email via Resend API (recommended for 100+ leads/day = 3,000+/month)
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
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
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
          .then((r) => {
            if (!r.ok) deliveryErrors.push(`resend_notify: HTTP ${r.status}`)
          })
          .catch(() => {
            deliveryErrors.push("resend_notify: network error")
          }),
      )

      // Instant auto-reply via Resend when RESEND_API_KEY is active
      tasks.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: `SantoGe Engineering <${fromAddr}>`,
            to: [leadRecord.email],
            subject: `Received: Your ${leadRecord.service} estimate & NDA request — SantoGe Technologies`,
            text: `Hi ${leadRecord.name},\n\nThank you for contacting SantoGe Technologies (UK-registered company with an 80-person engineering delivery centre in India).\n\n${leadRecord.ndaRequested ? "We have flagged your request for a Mutual NDA first.\n\n" : ""}Want to jump straight onto a discovery call? Book here: ${process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"}\n\nTo make our first reply immediately actionable, feel free to reply with:\n1. Your single highest-priority 90-day outcome\n2. Existing systems/APIs we need to integrate with\n3. Preferred timezone window (UK GMT, CET, EST/PST, AEST, GST)\n\nBest regards,\nSantoGe Technologies\nhttps://santoge.com/services\n+91 7708807942`,
          }),
        })
          .then((r) => {
            if (!r.ok) deliveryErrors.push(`resend_autoreply: HTTP ${r.status}`)
          })
          .catch(() => {
            deliveryErrors.push("resend_autoreply: network error")
          }),
      )
    }

    // B. Persistent Database Storage via Supabase REST API (prevents lead loss if email hits limits)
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
          .then((r) => {
            if (!r.ok) deliveryErrors.push(`supabase_leads: HTTP ${r.status}`)
          })
          .catch(() => {
            deliveryErrors.push("supabase_leads: network error")
          }),
      )
    }

    // C. Web3Forms pipeline (works out-of-the-box for initial testing; upgrade/pair with Resend above 250/mo)
    const primaryKey = process.env.WEB3FORMS_ACCESS_KEY || "f8a5aa5a-9060-46de-bef6-cea11428b474"
    const secondaryKey = process.env.WEB3FORMS_SECONDARY_ACCESS_KEY

    const sendWeb3Forms = async (accessKey: string, label: string) => {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[Lead · ${leadRecord.country}] ${leadRecord.service} (${leadRecord.budget}) — ${leadRecord.name}`,
            from_name: "SantoGe International Lead Engine",
            replyto: leadRecord.email,
            ...leadRecord,
          }),
        })
        if (!res.ok) deliveryErrors.push(`${label}: HTTP ${res.status}`)
      } catch {
        deliveryErrors.push(`${label}: network error`)
      }
    }

    tasks.push(sendWeb3Forms(primaryKey, "primary_web3forms"))
    if (secondaryKey) tasks.push(sendWeb3Forms(secondaryKey, "secondary_web3forms"))

    // D. CRM / Google Sheet / Slack / WhatsApp webhooks
    const webhookTargets = [
      { url: process.env.GOOGLE_SHEET_WEBHOOK_URL, name: "google_sheet" },
      { url: process.env.CRM_WEBHOOK_URL, name: "crm" },
      { url: process.env.WHATSAPP_WEBHOOK_URL, name: "whatsapp_alert" },
    ]
    for (const target of webhookTargets) {
      if (target.url) {
        const targetUrl = target.url
        const targetName = target.name
        tasks.push(
          fetch(targetUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(leadRecord),
          })
            .then((r) => {
              if (!r.ok) deliveryErrors.push(`${targetName}: HTTP ${r.status}`)
            })
            .catch(() => {
              deliveryErrors.push(`${targetName}: network error`)
            }),
        )
      }
    }

    if (process.env.SLACK_WEBHOOK_URL) {
      const slackUrl = process.env.SLACK_WEBHOOK_URL
      tasks.push(
        fetch(slackUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: `*New Lead (${leadRecord.country})*\n*Service:* ${leadRecord.service} | *Budget:* ${leadRecord.budget} | *Timeline:* ${leadRecord.timeline}\n*Contact:* ${leadRecord.name} (${leadRecord.email}) · ${leadRecord.company}\n*NDA:* ${leadRecord.ndaRequested ? "Yes" : "No"} | *Page:* ${leadRecord.landingPage} | *UTM:* ${leadRecord.utmSource}`,
          }),
        })
          .then((r) => {
            if (!r.ok) deliveryErrors.push(`slack: HTTP ${r.status}`)
          })
          .catch(() => {
            deliveryErrors.push("slack: network error")
          }),
      )
    }

    await Promise.allSettled(tasks)

    return NextResponse.json({
      success: true,
      lead: leadRecord,
      warnings: deliveryErrors.length > 0 ? deliveryErrors : undefined,
      calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge",
    })
  } catch {
    return NextResponse.json(
      { success: false, message: "Unexpected error processing your enquiry. Please email hello@santoge.com." },
      { status: 500 },
    )
  }
}
