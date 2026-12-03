import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Enterprise Software & AI Technology Stacks",
  description:
    "Explore our production practices across Next.js/React, Python/FastAPI/Django, Node.js/TypeScript, Flutter & AWS/Azure/Terraform. 80+ India team.",
  alternates: { canonical: "https://santoge.com/tech" },
  openGraph: {
    title: "Enterprise Tech Stacks | SantoGe Technologies",
    description: "Production React, Next.js, Python AI, Node.js, Flutter & Cloud DevOps practices.",
    url: "https://santoge.com/tech",
    type: "website",
  },
}

const techJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Enterprise Software & AI Technology Stacks",
      url: "https://santoge.com/tech",
      provider: { "@type": "Organization", name: "SantoGe Technologies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: "https://santoge.com/services" },
        { "@type": "ListItem", position: 2, name: "Tech Stacks", item: "https://santoge.com/tech" },
      ],
    },
  ],
}

export default function TechHubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(techJsonLd) }} />
      {children}
    </>
  )
}
