import type React from "react"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import LiveInterface from "@/components/live-interface"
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
import { COUNTRY_CONFIGS, type CountryCode, type CountryProgrammaticPage, getCountryPageBySlug, getCountryPages } from "@/lib/global-seo-data"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"

/** split the H1 so the audience tail ("for UK teams") renders lighter */
function splitHeadline(h1: string): [string, string | undefined] {
  const m = h1.match(/^(.*?)\s((?:for|in|across)\s.*)$/i)
  if (m && m[1].length > 12) return [m[1], m[2]]
  return [h1, undefined]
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
          primary={{ href: `/${code}`, label: `Explore ${cfg.name} solutions` }}
        />
      </StudioPage>
    )
  }

  const seed = `/${code}/${page.slug}`
  const scene = sceneFor(page.slug, page.matrix)
  const [h1Lead, h1Tail] = splitHeadline(page.h1)
  const shortTimeline = (page.timeline.match(/\d+\s*[–-]\s*\d+\s*(weeks|months|days)/i) || [page.timeline])[0]
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/santoge"

  const allCountryPages = getCountryPages(code)
  const related = page.relatedSlugs
    .map((s) => allCountryPages.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  /* ───────── sections: the order adapts to the page's intent ───────── */
  const sections: Record<string, React.ReactNode> = {
    answer: (
      <CleanSection key="answer" label="The short answer" title={<>What {cfg.name} teams get</>} wide>
        <p className="cl-statement">{page.answerFirst}</p>
      </CleanSection>
    ),

    shift: (
      <CleanSection
        key="shift"
        label="Before and after"
        title={<>What changes when you work with SantoGe</>}
        intro={`The problems ${cfg.name} teams bring to us, and what lands in their repositories instead.`}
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
        intro={`Fixed-price milestones, invoiced in ${cfg.currencyCode}. Most ${page.badge} projects land between ${page.priceRangeLocal}.`}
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
        <CleanList
          items={[
            { title: "Discovery and NDA", text: "Mutual NDA, a scoping workshop and a fixed architecture sign-off in week one." },
            { title: "Design and data model", text: "Clickable prototype, database schema and API contracts reviewed with your team." },
            { title: "Two-week sprints", text: "Working software on staging every fortnight, covered by automated end-to-end tests." },
            { title: "Launch and handover", text: "Zero-downtime release, documentation, training and the full source code in your repositories." },
          ]}
        />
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
        title={<>Built around {cfg.shortName} law from day one</>}
        intro="Encryption, audit logging and data residency are designed in, not bolted on before launch."
      >
        <CleanChips items={[...page.localComplianceLaws, ...cfg.complianceBodies.filter((b) => !page.localComplianceLaws.includes(b))]} />
      </CleanSection>
    ),

    salary: (
      <CleanSection
        key="salary"
        label="Cost benchmark"
        title={<>{cfg.name} hiring costs vs a dedicated SantoGe pod</>}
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
    "cost-pricing": ["answer", "pricing", "salary", "shift", "process", "architecture", "compliance"],
    "compliance-industry": ["answer", "compliance", "shift", "architecture", "pricing", "process", "salary"],
    "migration-rescue": ["answer", "shift", "process", "architecture", "pricing", "compliance", "salary"],
    "city-hub": ["answer", "shift", "pricing", "process", "salary", "architecture", "compliance"],
    flagship: ["answer", "shift", "pricing", "process", "architecture", "salary", "compliance"],
  }
  const order = ORDER[page.matrix] || ORDER.flagship

  return (
    <StudioPage watermark={`${cfg.shortName} HUB`} themeSeed={seed} clean>
      <CleanHero scene="globe" seed={seed}
        crumbs={[{ href: `/${code}`, label: `${cfg.name}` }, { label: page.badge }]}
        label={page.badge}
        title={h1Lead}
        soft={h1Tail}
        lead={page.metaDescription}
        primary={{ href: "#get-quote", label: `Get a ${cfg.currencyCode} quote` }}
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
        label={`${cfg.shortName} Architecture`}
        title={`How we engineer ${page.badge.toLowerCase()} for ${cfg.name} teams`}
        src={
          page.slug.includes("ai") || page.slug.includes("rag") || page.slug.includes("chatbot")
            ? "/images/svg-ai-neural-engine.svg"
            : page.slug.includes("health") || page.slug.includes("hipaa") || page.slug.includes("telehealth")
              ? "/images/svg-healthcare-clinical.svg"
              : page.slug.includes("flutter") || page.slug.includes("mobile") || page.slug.includes("ios") || page.slug.includes("android")
                ? "/images/svg-mobile-flutter.svg"
                : page.slug.includes("erp") || page.slug.includes("logistics")
                  ? "/images/svg-erp-supplychain.svg"
                  : page.slug.includes("saas") || page.slug.includes("mvp")
                    ? "/images/svg-saas-multitenant.svg"
                    : page.slug.includes("aws") || page.slug.includes("azure") || page.slug.includes("cloud") || page.slug.includes("devops")
                      ? "/images/svg-cloud-finops.svg"
                      : page.matrix === "cost-pricing"
                        ? "/images/industry-finance.svg"
                        : page.matrix === "compliance-industry"
                          ? "/images/svg-security-vault.svg"
                          : page.matrix === "migration-rescue"
                            ? "/images/blog-transformation.svg"
                            : "/images/svg-global-corridor.svg"
        }
        alt={`${page.badge} animated architecture for ${cfg.name}`}
      />

      {order.map((k) => sections[k])}

      <CleanSection key="faq" id="page-faqs" label="FAQ" title={<>Questions about {page.badge}</>}>
        <CleanFaq items={page.faqs} />
      </CleanSection>

      {related.length > 0 && (
        <CleanSection label={`More for ${cfg.name}`} title="Related services" tone="white">
          <CleanLinks
            items={[
              ...related.map((r) => ({ href: `/${code}/${r.slug}`, label: r.h1, meta: r.priceRangeLocal })),
              { href: `/${code}`, label: `All ${allCountryPages.length} ${cfg.shortName} services`, meta: "Browse" },
            ]}
          />
        </CleanSection>
      )}

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text={`Tell us what you need. We reply with scope, timeline and a ${cfg.currencyCode} price, under mutual NDA.`}
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: calendlyUrl, label: "Book a call", external: true }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm formId={`${code}_bottom_${page.slug}`} sourceLabel={`${code}_bottom_${page.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
