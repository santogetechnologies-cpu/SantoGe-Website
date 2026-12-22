import DismissLoader from "@/components/dismiss-loader"
import { StudioPage } from "@/components/studio-shell"
import { CleanHero, CleanLinks, CleanSection } from "@/components/clean"

/** Used by section-level not-found files. Not a root app/not-found.tsx: Next would add its scripts to the homepage. */
export default function NotFoundView() {
  return (
    <StudioPage watermark="404" clean>
      <DismissLoader />
      <CleanHero
        art="/not-found"
        label="Error 404"
        title="This page isn't here."
        soft="Let's get you back on track."
        lead="The address may have changed, or the link may be out of date."
        primary={{ href: "/services", label: "See our services" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />
      <div style={{ height: 72 }} />
      <CleanSection label="Popular pages" title="Where people usually go" tone="white">
        <CleanLinks
          items={[
            { href: "/solutions", label: "Solutions by industry", meta: "Browse" },
            { href: "/hire-developers", label: "Hire developers", meta: "Browse" },
            { href: "/cost-estimator", label: "Cost estimator", meta: "Tool" },
            { href: "/case-studies", label: "Case studies", meta: "Read" },
          ]}
        />
      </CleanSection>
    </StudioPage>
  )
}
