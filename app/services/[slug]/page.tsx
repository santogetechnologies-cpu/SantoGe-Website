import { StudioPage } from "@/components/studio-shell"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import {
  CleanChips,
  CleanCta,
  CleanFaq,
  CleanHero,
  CleanLinks,
  CleanList,
  CleanSection,
  CleanShowcase,
  CleanSvgShowcase,
} from "@/components/clean"
import { interfaceForScene, sceneFor } from "@/lib/page-theme"
import { serviceDetailsBySlug } from "@/lib/services-data"

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = serviceDetailsBySlug[params.slug]

  if (!service) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Service not found" primary={{ href: "/services", label: "View all services" }} />
      </StudioPage>
    )
  }

  const shortTitle = service.eyebrow.split("— ")[1] || service.h1
  const [h1Lead, h1Tail] = service.h1.split(/\s+—\s+/)
  const svgSrc =
    params.slug.includes("ai")
      ? "/images/svg-ai-neural-engine.svg"
      : params.slug.includes("cloud")
        ? "/images/svg-cloud-finops.svg"
        : params.slug.includes("erp")
          ? "/images/svg-erp-supplychain.svg"
          : params.slug.includes("mobile")
            ? "/images/svg-mobile-flutter.svg"
            : params.slug.includes("ui-ux")
              ? "/images/svg-uiux-designsystem.svg"
              : params.slug.includes("qa")
                ? "/images/svg-qa-playwright.svg"
                : params.slug.includes("saas")
                  ? "/images/svg-saas-multitenant.svg"
                  : "/images/svg-architecture-mesh.svg"

  return (
    <StudioPage watermark="ENGINEERING" clean>
      <CleanHero scene="blueprint" seed={params.slug}
        crumbs={[{ href: "/services", label: "Services" }, { label: shortTitle }]}
        label={shortTitle}
        title={h1Lead}
        soft={h1Tail}
        lead={service.metaDescription}
        primary={{ href: "#get-quote", label: "Get a fixed quote" }}
        secondary={{ href: `/hire-developers/${service.relatedHire}`, label: "Hire a dedicated team" }}
        facts={[
          { label: "Budget", value: service.costRange },
          { label: "Timeline", value: service.timelineRange },
          { label: "Starting team", value: service.startingTeam },
        ]}
      />

      <CleanShowcase label="What you get" title="Production software your team can see working">
        <LiveInterface kind={interfaceForScene(sceneFor(params.slug))} />
      </CleanShowcase>

      <CleanSvgShowcase
        label="Reference Blueprint"
        title={`How we structure ${shortTitle.toLowerCase()} for clean handover`}
        src={svgSrc}
        alt={`${shortTitle} animated system architecture`}
      />

      <CleanSection label="The short answer" title={`${shortTitle}, explained`} wide>
        <p className="cl-statement">{service.answerFirst}</p>
      </CleanSection>

      <CleanSection label="Who it is for" title="Built for teams like yours" tone="white">
        <CleanList items={service.idealFor} />
      </CleanSection>

      <CleanSection label="Deliverables" title="What you actually receive">
        <CleanList items={service.deliverables} />
      </CleanSection>

      <CleanSection label="How delivery works" title="Four stages, no surprises" tone="white">
        <CleanList items={service.processSteps.map((s) => ({ title: `${s.stage.replace(/^\d+\.\s*/, "")} · ${s.timing}`, text: s.detail }))} />
      </CleanSection>

      <CleanSection label="Our perspective" title="Why engineering discipline lowers total cost" wide>
        <div className="space-y-6 max-w-3xl">
          {service.deepOverview.map((p) => (
            <p key={p} className="text-[17px] leading-[1.75] text-[#4a4a4a]">
              {p}
            </p>
          ))}
        </div>
      </CleanSection>

      <CleanSection label="Technology" title="A proven production stack" tone="white">
        <div className="space-y-10">
          {service.techStack.map((g) => (
            <div key={g.category} className="space-y-4">
              <span className="cl-label">{g.category}</span>
              <CleanChips items={g.items} />
            </div>
          ))}
        </div>
      </CleanSection>

      <CleanSection label="Risk control" title="Common risks, and how we remove them" tone="ink">
        <CleanList items={service.risksAndMitigation.map((r) => ({ title: r.risk, text: r.mitigation }))} />
      </CleanSection>

      <CleanSection label="FAQ" title={`${shortTitle} questions`}>
        <CleanFaq items={service.faqs} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related services" tone="white">
        <CleanLinks
          items={[
            ...service.relatedServices
              .map((s) => serviceDetailsBySlug[s])
              .filter(Boolean)
              .map((t) => ({ href: `/services/${t.slug}`, label: t.eyebrow.split("— ")[1] || t.h1, meta: t.costRange })),
            { href: `/hire-developers/${service.relatedHire}`, label: "Hire engineers for this track", meta: "Hire" },
            { href: "/case-studies", label: "Case studies", meta: "Proof" },
            { href: "/pricing", label: "Pricing and engagement models", meta: "Pricing" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text={`Tell us what you need. We reply with scope, timeline and price for your ${shortTitle.toLowerCase()} project, under mutual NDA.`}
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm defaultService={shortTitle} sourceLabel={`service_${service.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
