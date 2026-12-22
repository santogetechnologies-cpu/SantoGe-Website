import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { serviceDetails, serviceDetailsBySlug } from "@/lib/services-data"
import { buildFaqSchema } from "@/lib/faq-data"

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = serviceDetailsBySlug[params.slug]
  if (!service) {
    return { title: "Service Not Found", robots: { index: false, follow: true } }
  }
  const canonical = `https://santoge.com/services/${service.slug}`
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  }
}

export default function ServiceSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const service = serviceDetailsBySlug[params.slug]
  if (!service) notFound()
  const jsonLd = service
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: service.h1,
            serviceType: service.eyebrow,
            description: service.metaDescription,
            url: `https://santoge.com/services/${service.slug}`,
            provider: {
              "@type": "Organization",
              name: "SantoGe Technologies",
              url: "https://santoge.com",
            },
            areaServed: ["US", "GB", "AU", "CA", "AE", "EU"],
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
              {
                "@type": "ListItem",
                position: 2,
                name: service.eyebrow.split("— ")[1] || service.h1,
                item: `https://santoge.com/services/${service.slug}`,
              },
            ],
          },
          buildFaqSchema(service.faqs),
        ],
      }
    : null

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {children}
    </>
  )
}
