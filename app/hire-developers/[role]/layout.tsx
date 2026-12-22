import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { hireRoles, hireRolesBySlug } from "@/lib/hire-data"
import { buildFaqSchema } from "@/lib/faq-data"

export function generateStaticParams() {
  return hireRoles.map((r) => ({ role: r.slug }))
}

export async function generateMetadata({ params }: { params: { role: string } }): Promise<Metadata> {
  const role = hireRolesBySlug[params.role]
  if (!role) return { title: "Role Not Found", robots: { index: false, follow: true } }
  const canonical = `https://santoge.com/hire-developers/${role.slug}`
  return {
    title: role.metaTitle,
    description: role.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: role.metaTitle,
      description: role.metaDescription,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: role.metaTitle,
      description: role.metaDescription,
    },
  }
}

export default function HireRoleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { role: string }
}) {
  const role = hireRolesBySlug[params.role]
  if (!role) notFound()
  const jsonLd = role
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: role.h1,
            serviceType: `Hire ${role.roleName}`,
            description: role.metaDescription,
            provider: { "@type": "Organization", name: "SantoGe Technologies", url: "https://santoge.com" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Hire Developers", item: "https://santoge.com/hire-developers" },
              {
                "@type": "ListItem",
                position: 2,
                name: role.roleName,
                item: `https://santoge.com/hire-developers/${role.slug}`,
              },
            ],
          },
          buildFaqSchema(role.faqs),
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
