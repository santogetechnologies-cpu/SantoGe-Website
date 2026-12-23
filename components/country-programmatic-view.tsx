import { BOOKING_URL } from "@/lib/booking"
import type React from "react"
import { midSentence } from "@/lib/text"
import { faqsFor, guideFor } from "@/lib/page-guides"
import { getOtherCountryPages, getPrimaryPages, getRelatedPages } from "@/lib/seo-links"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import LiveInterface from "@/components/live-interface"
import GlobalCostCalculatorWidget from "@/components/global-cost-calculator-widget"
import {
  CleanCompare,
  CleanCta,
  CleanChips,
  CleanFaq,
  CleanHero,
  CleanLinks,
  CleanList,
  CleanSection,
  CleanShowcase,
  CleanSvgShowcase,
  CleanTable,
} from "@/components/clean"
import { asAdjective, COUNTRY_CONFIGS, inText, type CountryCode, type CountryProgrammaticPage, getCountryPageBySlug, getCountryPages } from "@/lib/global-seo-data"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"

/** split the H1 so the audience tail ("for UK teams") renders lighter */
function splitHeadline(h1: string): [string, string | undefined] {
  const m = h1.match(/^(.*?)\s((?:for|in|across)\s.*)$/i)
  if (m && m[1].length > 12) return [m[1], m[2]]
  return [h1, undefined]
}

/** Preselects the enquiry form's first step when the page already says what the visitor wants. */
function serviceForSlug(slug: string) {
  if (/^hire-|dedicated-|-team/.test(slug)) return "Hire Developers"
  if (/\berp\b/.test(slug)) return "ERP Development"
  if (/\b(ai|rag|mcp|chatbot)\b/.test(slug)) return "AI Solution"
  if (/\b(mobile|flutter|app)\b/.test(slug)) return "Web or Mobile App"
  return undefined
}

export default function CountryProgrammaticView({
  code,
  slug,
  initialPage,
}: {
  code: CountryCode
  slug: string
  initialPage?: CountryProgrammaticPage
}) {
  const cfg = COUNTRY_CONFIGS[code]
  const page = initialPage || getCountryPageBySlug(code, slug)

  if (!page) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false}
          label="Not found"
          title={`${cfg.name} engineering page not found`}
          primary={{ href: `/${code}`, label: `Explore ${asAdjective(cfg)} services` }}
        />
      </StudioPage>
    )
  }

  const seed = `/${code}/${page.slug}`
  const scene = sceneFor(page.slug, page.matrix)
  const [h1Lead, h1Tail] = splitHeadline(page.h1)
  const shortTimeline = (page.timeline.match(/\d+\s*[–-]\s*\d+\s*(weeks|months|days)/i) || [page.timeline])[0]
  const calendlyUrl = BOOKING_URL

  const allCountryPages = getPrimaryPages(code)
  const related = getRelatedPages(code, page)
  const guide = guideFor(page)
  const elsewhere = getOtherCountryPages(code, page.slug)

  /* ───────── sections: the order adapts to the page's intent ───────── */
  const sections: Record<string, React.ReactNode> = {
    answer: (
      <CleanSection key="answer" label="The short answer" title={<>What {asAdjective(cfg)} teams get</>} wide>
        <p className="cl-statement">{page.answerFirst}</p>
      </CleanSection>
    ),

    shift: (
      <CleanSection
        key="shift"
        label="Before and after"
        title={<>What changes when you work with SantoGe</>}
        intro={`The problems ${asAdjective(cfg)} teams bring to us, and what lands in their repositories instead.`}
        wide
      >
        <CleanCompare
          beforeTitle="Today"
          before={page.painPoints}
          afterTitle="With SantoGe"
          after={page.deliverables}
        />
      </CleanSection>
    ),

    pricing: (
      <CleanSection
        key="pricing"
        id="pricing"
        label={`2026 pricing · ${cfg.currencyCode}`}
        title={<>What it costs, tier by tier</>}
        intro={`Fixed-price milestones, invoiced in ${cfg.currencyCode}. Most ${page.badge} projects land in the ${page.priceRangeLocal} range.`}
        tone="white"
        wide
      >
        <CleanTable
          head={["Tier", "Scope", "Investment", "Duration"]}
          rows={page.pricingRows.map((r) => [r.tier, r.scope, r.localCost, r.duration])}
          numericCols={[2, 3]}
          note="Indicative ranges. Your fixed quote follows a free scoping call."
        />
      </CleanSection>
    ),

    process: (
      <CleanSection
        key="process"
        label="How delivery works"
        title={<>From NDA to go-live in {shortTimeline}</>}
        intro={`Live reviews during ${cfg.timezoneLabel} working hours, with working software on staging every two weeks.`}
      >
        <CleanList items={guide.steps} />
      </CleanSection>
    ),

    drivers: (
      <CleanSection key="drivers" label="Your budget" title={<>What moves the price of {guide.topicName}</>} intro="Two projects with the same name can cost very different amounts. These are the usual reasons." tone="white">
        <CleanList numbered={false} items={guide.drivers} />
      </CleanSection>
    ),

    industry: guide.industry && (
      <CleanSection key="industry" label="Industry detail" title={<>What {guide.industry.name} software has to cope with</>}>
        <CleanList numbered={false} items={guide.industry.items} />
      </CleanSection>
    ),

    angle: guide.angle && (
      <CleanSection key="angle" label={guide.angle.label} title={guide.angle.title}>
        <CleanList numbered={false} items={guide.angle.items} />
      </CleanSection>
    ),

    architecture: (
      <CleanSection
        key="architecture"
        label="Reference architecture"
        title={page.caseBlueprint.title}
        intro={page.caseBlueprint.problem}
      >
        <CleanList
          numbered={false}
          items={[
            { title: "Architecture", text: page.caseBlueprint.architecture },
            { title: "Cloud region", text: cfg.cloudRegion },
            { title: "Stack", text: page.caseBlueprint.stack.join(" · ") },
          ]}
        />
      </CleanSection>
    ),

    compliance: (
      <CleanSection
        key="compliance"
        label="Compliance"
        title={<>Built around {asAdjective(cfg)} law from day one</>}
        intro="Encryption, audit logging and data residency are designed in, not bolted on before launch."
      >
        <CleanChips items={[...page.localComplianceLaws, ...cfg.complianceBodies.filter((b) => !page.localComplianceLaws.includes(b))]} />
      </CleanSection>
    ),

    salary: (
      <CleanSection
        key="salary"
        label="Cost benchmark"
        title={<>{asAdjective(cfg)} hiring costs vs a dedicated SantoGe pod</>}
        intro="Monthly cost of a senior engineer, compared with a permanent engineer from our 80-person delivery centre."
        tone="ink"
        wide
      >
        <CleanTable
          head={["Role", `${cfg.shortName} onshore (yearly)`, `${cfg.shortName} onshore (monthly)`, "SantoGe (monthly)", "Difference"]}
          rows={cfg.salaryBenchmark.map((b) => [b.role, b.localOnshoreAnnual, b.localMonthlyApprox, b.santogeMonthly, b.savingsPercent])}
          numericCols={[1, 2, 3, 4]}
          note="Indicative 2026 compensation benchmarks."
        />
      </CleanSection>
    ),
  }

  const ORDER: Record<CountryProgrammaticPage["matrix"], string[]> = {
    "cost-pricing": ["answer", "pricing", "drivers", "angle", "salary", "shift", "industry", "process", "architecture", "compliance"],
    "compliance-industry": ["answer", "industry", "compliance", "angle", "shift", "architecture", "pricing", "drivers", "process", "salary"],
    "migration-rescue": ["answer", "angle", "shift", "process", "architecture", "pricing", "drivers", "compliance", "salary"],
    "city-hub": ["answer", "shift", "pricing", "drivers", "process", "angle", "salary", "architecture", "compliance"],
    flagship: ["answer", "shift", "pricing", "drivers", "process", "industry", "angle", "architecture", "salary", "compliance"],
  }
  const order = ORDER[page.matrix] || ORDER.flagship

  return (
    <StudioPage watermark={`${cfg.shortName} HUB`} themeSeed={seed} clean>
      <CleanHero art={seed}
        crumbs={[{ href: `/${code}`, label: `${cfg.name}` }, { label: page.badge }]}
        label={page.badge}
        title={h1Lead}
        soft={h1Tail}
        lead={page.metaDescription}
        primary={{ href: "#get-quote", label: `Get ${cfg.currencyCode.startsWith("A") ? "an" : "a"} ${cfg.currencyCode} quote` }}
        secondary={{ href: calendlyUrl, label: "Book a call", external: true }}
        facts={[
          { label: "Budget", value: page.priceRangeLocal },
          { label: "Timeline", value: shortTimeline },
          { label: "Team", value: "80+ in-house engineers" },
        ]}
      />

      <CleanShowcase label="What you get" title="Production software your team can see working">
        <LiveInterface kind={interfaceForScene(scene)} symbol={cfg.currencySymbol} region={cfg.name} />
      </CleanShowcase>

      <CleanSvgShowcase
        label="How it fits together"
        title={`How we engineer ${midSentence(page.badge)} for ${asAdjective(cfg)} teams`}
        page={seed}
        kind="system"
        alt={`${page.badge} system diagram for ${inText(cfg)}`}
      />

      {order.map((k) => sections[k])}

      {page.matrix === "cost-pricing" && (
        <section className="cl-sec cl-extra" aria-label="Cost calculator">
          <div className="cl-wrap">
            <GlobalCostCalculatorWidget defaultCountry={code} contextLabel={page.badge} />
          </div>
        </section>
      )}

      <CleanSection key="faq" id="page-faqs" label="FAQ" title={<>Questions about {page.badge}</>}>
        <CleanFaq items={faqsFor(page)} />
      </CleanSection>

      {related.length > 0 && (
        <CleanSection label={`More for ${cfg.name}`} title="Related services" tone="white">
          <CleanLinks
            items={[
              ...related.map((r) => ({ href: `/${code}/${r.slug}`, label: r.h1, meta: r.priceRangeLocal })),
              { href: `/${code}`, label: `All ${allCountryPages.length} ${asAdjective(cfg)} services`, meta: "Browse" },
            ]}
          />
        </CleanSection>
      )}

      {elsewhere.length > 0 && (
        <CleanSection label="Other countries" title="The same service, priced locally">
          <CleanLinks
            items={elsewhere.map((e) => ({ href: `/${e.code}/${e.page.slug}`, label: e.page.h1, meta: e.page.priceRangeLocal }))}
          />
        </CleanSection>
      )}

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text={`Tell us what you need. We reply with scope, timeline and ${cfg.currencyCode.startsWith("A") ? "an" : "a"} ${cfg.currencyCode} price, under mutual NDA.`}
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: calendlyUrl, label: "Book a call", external: true }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm defaultService={serviceForSlug(page.slug)} formId={`${code}_bottom_${page.slug}`} sourceLabel={`${code}_bottom_${page.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
