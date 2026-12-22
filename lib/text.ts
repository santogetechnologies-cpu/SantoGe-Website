/** Lower-case a phrase for mid-sentence use, keeping acronyms and brand spellings (AI, ERP, SaaS, FinTech, Next.js). */
export function midSentence(s: string): string {
  return s.replace(/[A-Za-z][A-Za-z.]*/g, (w) => (KEEP.has(w) || !/^[A-Z][a-z]+$/.test(w) ? w : w.toLowerCase()))
}
const KEEP = new Set(["Python", "Flutter", "React", "Django", "Azure", "Shopify", "Magento", "Excel", "Postgres", "Playwright", "Kerala", "India", "Dubai", "Stripe", "Terraform"])

/** Shorten to a limit at a word boundary, without dangling joiners, brackets or punctuation. */
export function clip(s: string, max: number): string {
  let out = s.trim()
  if (out.length > max) {
    out = out.slice(0, max + 1).replace(/\s+\S*$/, "")
    if (out.lastIndexOf("(") > out.lastIndexOf(")")) out = out.slice(0, out.lastIndexOf("("))
    let prev = ""
    while (prev !== out) {
      prev = out
      out = out.replace(/[\s,;:|&+·–—-]+$/, "").replace(/\s(and|or|for|with|in|of|to|the|a|an|at|by|from|on|plus|our|your|into|under)$/i, "")
    }
  }
  return out
}

/** Shorten a description and close it as a sentence. */
export function clipSentence(s: string, max: number): string {
  const t = s.trim()
  if (t.length <= max) return /[.!?]$/.test(t) ? t : `${clip(t, max - 1)}.`
  const cut = t.slice(0, max)
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "))
  if (stop > max * 0.6) return cut.slice(0, stop + 1)
  return `${clip(t, max - 1).replace(/[.!?]+$/, "")}.`
}
