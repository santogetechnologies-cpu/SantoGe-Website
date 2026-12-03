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

    // 1. Honeypot check
    if (data.website_hp && data.website_hp.trim().length > 0) {
      return NextResponse.json({ success: true, filtered: true })
    }

    const name = (data.name || "").trim()
    const email = (data.email || "").trim()

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid name and work email." },
        { status: 400 },
      )
    }

    if (isDisposableEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Please use your business or personal email address rather than a temporary inbox." },
        { status: 400 },
      )
    }

    // 2. Optional Cloudflare Turnstile verification (active automatically once TURNSTILE_SECRET_KEY is configured)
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
          { success: false, message: "Spam verification failed. Please retry." },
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

    // 3. Primary email pipeline (Web3Forms) + optional secondary Web3Forms key for dual inbox delivery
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

    tasks.push(sendWeb3Forms(primaryKey, "primary_email"))
    if (secondaryKey) {
      tasks.push(sendWeb3Forms(secondaryKey, "secondary_email"))
    }

    // 4. Optional Google Sheet / CRM / Slack / WhatsApp webhook integrations (connect via env vars later)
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
            text: `*New Lead (${leadRecord.country})*\n*Service:* ${leadRecord.service}\n*Budget:* ${leadRecord.budget} | *Timeline:* ${leadRecord.timeline}\n*Name:* ${leadRecord.name} (${leadRecord.email})\n*Company:* ${leadRecord.company}\n*NDA Requested:* ${leadRecord.ndaRequested ? "Yes" : "No"}\n*Page:* ${leadRecord.landingPage} | *UTM:* ${leadRecord.utmSource}`,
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
      autoReplySummary: {
        greeting: `Thank you, ${name}. We received your ${leadRecord.service} enquiry.`,
        questions: [
          "What is the single most critical business outcome you want in the first 90 days?",
          "Do you have existing wireframes, PRDs, APIs, or legacy databases we should integrate with?",
          "Which timezone window (UK GMT/BST, US EST/PST, AU AEST, UAE GST, EU CET) works best for a 30-minute discovery call?",
        ],
      },
    })
  } catch {
    return NextResponse.json(
      { success: false, message: "Unexpected error processing your enquiry. Please email hello@santoge.com." },
      { status: 500 },
    )
  }
}
