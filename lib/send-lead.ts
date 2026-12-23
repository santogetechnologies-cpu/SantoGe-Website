const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * Sends a short enquiry to the mail relay and to our own API at the same time. Resolves to true only
 * when at least one of them confirms delivery, so forms never thank a visitor for a lost message.
 */
export async function sendLead(relay: Record<string, unknown>, api: Record<string, unknown>): Promise<boolean> {
  const post = (url: string, body: unknown) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    }).then(async (r) => (r.ok ? ((await r.json()) as { success?: boolean; deliveredServerSide?: boolean }) : null))

  const toRelay = () => post("https://api.web3forms.com/submit", relay).then((j) => Boolean(j?.success)).catch(() => false)
  const [byRelay, byApi] = await Promise.all([
    toRelay().then(async (ok) => ok || (await wait(1200), toRelay())),
    post("/api/lead", api).then((j) => Boolean(j?.deliveredServerSide)).catch(() => false),
  ])
  return byRelay || byApi
}

export const LEAD_FAILED = "That didn't send. Please try again, or message us on WhatsApp at +91 7708807942."
