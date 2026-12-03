import type { Metadata } from "next"
import HomeExperience from "@/components/home-experience"

export const metadata: Metadata = {
  title: "SantoGe Technologies — Software, Engineered | Web Apps, Custom Software & AI",
  description:
    "SantoGe Technologies designs and builds high-performance web applications, custom software, and AI automation systems with engineering precision.",
  alternates: {
    canonical: "https://santoge.com/",
  },
  openGraph: {
    title: "SantoGe Technologies — Software, Engineered",
    description:
      "Web apps, custom software, and AI systems designed and engineered with precision.",
    url: "https://santoge.com/",
    type: "website",
  },
}

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "SantoGe Technologies",
  url: "https://santoge.com/",
  image: "https://santoge.com/images/santoge-logo.png",
  description:
    "Engineering studio building web applications, custom software architectures, and production AI systems.",
  email: "hello@santoge.com",
  telephone: "+91-7708807942",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4th Floor, Capital Towers, Statue, Palayam",
    addressLocality: "Thiruvananthapuram",
    addressRegion: "Kerala",
    postalCode: "695001",
    addressCountry: "IN",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Engineering Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Applications" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Development" } },
    ],
  },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomeExperience />
    </>
  )
}
