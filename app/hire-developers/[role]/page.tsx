import { StudioPage } from "@/components/studio-shell"
import LiveInterface from "@/components/live-interface"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import {
  CleanChips,
  CleanCompare,
  CleanCta,
  CleanFaq,
  CleanHero,
  CleanLinks,
  CleanList,
  CleanSection,
  CleanShowcase,
  CleanSvgShowcase,
  CleanTable,
} from "@/components/clean"
import { hireRoles, hireRolesBySlug } from "@/lib/hire-data"
import { nextInRing } from "@/lib/ring"

export default function HireRolePage({ params }: { params: { role: string } }) {
  const role = hireRolesBySlug[params.role]

  if (!role) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Role not found" primary={{ href: "/hire-developers", label: "Back to hire developers" }} />
      </StudioPage>
    )
  }

  return (
    <StudioPage watermark="ENGINEERS" clean>
      <CleanHero scene="code" seed={params.role}
        crumbs={[{ href: "/hire-developers", label: "Hire developers" }, { label: role.roleName }]}
        label="Dedicated engineers · 80+ in-house"
        title={role.h1}
        lead={role.answerFirst}
        primary={{ href: "#get-quote", label: "Request profiles" }}
        secondary={{ href: `/services/${role.relatedService}`, label: "Or a fixed-scope project" }}
        facts={[
          { label: "Onboarding", value: role.onboardingTime },
          { label: "Trial", value: role.trialNote },
          { label: "Contract", value: "Mutual NDA · 100% IP to you" },
        ]}
      />

      <CleanShowcase label="Day to day" title="Your dedicated engineers, visible every day">
        <LiveInterface kind="sprint" />
      </CleanShowcase>

      <CleanSvgShowcase
        label="Team Integration"
        title={`How our ${role.roleName} collaborate inside your workflow`}
        page={`/hire-developers/${params.role}`}
        alt={`${role.roleName} animated delivery workflow`}
      />

      <CleanSection
        label="Rates"
        title={`${role.roleName} rates by seniority`}
        intro="Full-time, dedicated engineers billed monthly. No recruitment fees."
        tone="white"
        wide
      >
        <CleanTable
          head={["Seniority", "Experience", "Monthly", "Hourly equivalent"]}
          rows={role.rates.map((r) => [r.level, r.experience, r.monthlyRange, r.hourlyRange])}
          numericCols={[2, 3]}
          note="Indicative 2026 rates. Your quote follows a short call."
        />
      </CleanSection>

      <CleanSection label="Skills" title="What our engineers work with">
        <div className="space-y-10">
          {role.skillsMatrix.map((m) => (
            <div key={m.domain} className="space-y-4">
              <span className="cl-label">{m.domain}</span>
              <CleanChips items={m.skills} />
            </div>
          ))}
        </div>
      </CleanSection>

      <CleanSection label="Vetting" title="How every engineer is vetted" tone="white">
        <CleanList items={role.vettingProcess.map((v) => ({ title: v.step, text: v.detail }))} />
      </CleanSection>

      <CleanSection label="Options" title="Hiring locally, freelancers, or SantoGe" wide>
        <CleanCompare
          beforeTitle="Local hire or freelancers"
          before={[
            "Three to five months of recruiting, plus fees and payroll overhead",
            "Freelancer code that nobody else reviews",
            "Availability that can disappear mid-project",
          ]}
          afterTitle="SantoGe dedicated engineer"
          after={[
            "Permanent engineers from our 80+ person team, onboarded in days",
            "Senior code review on every pull request",
            "Scale up, down or swap engineers on a written contract",
          ]}
        />
      </CleanSection>

      <CleanSection label="FAQ" title={`Hiring ${role.roleName} questions`} tone="white">
        <CleanFaq items={role.faqs} />
      </CleanSection>

      <CleanSection label="Keep exploring" title="Related">
        <CleanLinks
          items={[
            ...nextInRing(hireRoles, role.slug).map((x) => ({ href: `/hire-developers/${x.slug}`, label: `Hire ${x.roleName}`, meta: "Hire" })),
            { href: `/services/${role.relatedService}`, label: "Fixed-scope project delivery", meta: "Service" },
            { href: "/hire-developers", label: "All roles we staff", meta: "Browse" },
            { href: "/pricing", label: "Pricing and engagement models", meta: "Pricing" },
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Meet your engineers this week."
        text={`Tell us the skills you need. We share vetted ${role.roleName} profiles within 48 hours.`}
        primary={{ href: "#get-quote", label: "Request profiles" }}
        secondary={{ href: "/cost-estimator", label: "Estimate the cost" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm defaultService="Hire Developers" sourceLabel={`hire_${role.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
