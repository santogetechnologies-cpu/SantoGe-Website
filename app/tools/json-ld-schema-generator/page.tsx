"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Check, Code2, Copy } from "lucide-react"
import { StudioPage } from "@/components/studio-shell"
import { PageArt } from "@/components/clean"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

export default function JsonLdSchemaGeneratorPage() {
  const [orgName, setOrgName] = useState("Acme Software Corp")
  const [url, setUrl] = useState("https://example.com/service")
  const [serviceName, setServiceName] = useState("Custom AI & SaaS Development")
  const [country, setCountry] = useState("United States")
  const [currency, setCurrency] = useState("USD")
  const [minPrice, setMinPrice] = useState("15000")
  const [maxPrice, setMaxPrice] = useState("65000")
  const [faqQ, setFaqQ] = useState("How long does a Phase 1 MVP take?")
  const [faqA, setFaqA] = useState("Most custom Phase 1 MVPs ship in 6 to 10 weeks with automated QA.")
  const [copied, setCopied] = useState(false)

  const output = useMemo(() => {
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: serviceName,
          areaServed: { "@type": "Country", name: country },
          provider: { "@type": "Organization", name: orgName, url },
          offers: {
            "@type": "Offer",
            priceCurrency: currency,
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: currency,
              minPrice: Number(minPrice) || 0,
              maxPrice: Number(maxPrice) || 0,
            },
          },
        },
        {
          "@type": "SoftwareApplication",
          name: serviceName,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, iOS, Android",
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: faqQ,
              acceptedAnswer: { "@type": "Answer", text: faqA },
            },
          ],
        },
      ],
    }
    return `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`
  }, [orgName, url, serviceName, country, currency, minPrice, maxPrice, faqQ, faqA])

  const copySchema = async () => {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <StudioPage watermark="JSON-LD" clean>
      <section className="cl-hero cl-hero--stage">
        <div className="cl-wrap">
          <div className="cl-hero-grid">
          <div className="cl-hero-copy">
          <span className="cl-label">Free tool · structured data</span>
          <h1 className="cl-h1">
            JSON-LD schema generator.<span className="cl-soft"> Service, price and FAQ markup.</span>
          </h1>
          <p className="cl-lead">Generate valid structured data for Google Search and AI search results. No login required.</p>
          </div>
          <div className="cl-hero-visual cl-hero-visual--art">
            <PageArt page="/tools/json-ld-schema-generator" eager />
          </div>
          </div>
          </div>
      </section>
      <div className="cl-wrap pb-24 space-y-12" style={{ marginTop: 72 }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 sg-glass p-6 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#e01e1e]" /> Configure Entity Properties
            </h2>
            <div className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-medium mb-1">Organization Name</label>
                <input value={orgName} onChange={(e) => setOrgName(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
              </div>
              <div>
                <label className="block font-medium mb-1">Canonical Page URL</label>
                <input value={url} onChange={(e) => setUrl(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
              </div>
              <div>
                <label className="block font-medium mb-1">Service / Solution Name</label>
                <input value={serviceName} onChange={(e) => setServiceName(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium mb-1">Country Served</label>
                  <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Currency Code</label>
                  <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white">
                    <option value="USD">USD ($)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="AED">AED</option>
                    <option value="CAD">CAD (CA$)</option>
                    <option value="AUD">AUD (A$)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium mb-1">Min Price</label>
                  <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Max Price</label>
                  <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
                </div>
              </div>
              <div>
                <label className="block font-medium mb-1">Sample FAQ Question</label>
                <input value={faqQ} onChange={(e) => setFaqQ(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
              </div>
              <div>
                <label className="block font-medium mb-1">Sample FAQ Answer</label>
                <textarea rows={2} value={faqA} onChange={(e) => setFaqA(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-black/15 bg-white" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 sg-glass p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="sg-mono text-[#e01e1e]">Ready-to-Paste JSON-LD Output</span>
              <button type="button" onClick={copySchema} className="sg-pill-btn text-xs py-2 px-4 cursor-pointer">
                {copied ? <><Check className="w-3.5 h-3.5" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy Script</>}
              </button>
            </div>
            <pre className="p-5 rounded-2xl bg-[#FAFAF7] border border-black/10 text-[#111111] font-mono text-xs overflow-x-auto leading-relaxed">
              <code>{output}</code>
            </pre>
            <div className="flex flex-wrap gap-3 pt-2 text-xs">
              <Link href="/us" className="text-[#e01e1e] hover:underline font-mono">US Engineering Hub →</Link>
              <Link href="/uk" className="text-[#e01e1e] hover:underline font-mono">UK Engineering Hub →</Link>
              <Link href="/ae" className="text-[#e01e1e] hover:underline font-mono">UAE Engineering Hub →</Link>
            </div>
          </div>
        </div>

        <div className="cl-form-inner" style={{ marginLeft: 0 }}>
          <MultiStepEnquiryForm sourceLabel="tool_json_ld" />
        </div>
      </div>
    </StudioPage>
  )
}
