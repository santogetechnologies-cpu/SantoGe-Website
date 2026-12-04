import type { Metadata } from "next"
import { COUNTRY_CONFIGS, type CountryCode, type CountryProgrammaticPage, getCountryPageBySlug } from "@/lib/global-seo-data"
import { getEquivalentCountryHreflangs, getSeoPage } from "@/lib/seo-repository"
import { buildFaqSchema } from "@/lib/faq-data"

export async function buildCountrySlugMetadataAsync(code: CountryCode, slug: string): Promise<Metadata> {
  const cfg = COUNTRY_CONFIGS[code]
  const page = await getSeoPage(code, slug)
  if (!page) {
    return {
      title: `${cfg.name} Software Engineering Page Not Found | SantoGe`,
      robots: { index: false, follow: true },
    }
  }
  const canonical = `https://santoge.com/${code}/${page.slug}`
  const languages = await getEquivalentCountryHreflangs(code, page.slug)
  const cleanTitle = page.metaTitle.replace(/\s*\|\s*SantoGe(\s+Technologies)?$/i, "")

  return {
    // country layouts set a plain-string title, so the root "%s | SantoGe" template is not inherited
    title: { absolute: cleanTitle.length <= 50 ? `${cleanTitle} | SantoGe` : cleanTitle },
    description: page.metaDescription,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: `${cleanTitle} | SantoGe Technologies`,
      description: page.metaDescription,
      url: canonical,
      locale: cfg.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} | SantoGe Technologies`,
      description: page.metaDescription,
    },
  }
}

export function buildCountrySlugMetadata(code: CountryCode, slug: string): Metadata {
  const cfg = COUNTRY_CONFIGS[code]
  const page = getCountryPageBySlug(code, slug)
  if (!page) {
    return {
      title: `${cfg.name} Software Engineering Page Not Found | SantoGe`,
      robots: { index: false, follow: true },
    }
  }
  const canonical = `https://santoge.com/${code}/${page.slug}`
  const cleanTitle = page.metaTitle.replace(/\s*\|\s*SantoGe(\s+Technologies)?$/i, "")
  return {
    // country layouts set a plain-string title, so the root "%s | SantoGe" template is not inherited
    title: { absolute: cleanTitle.length <= 50 ? `${cleanTitle} | SantoGe` : cleanTitle },
    description: page.metaDescription,
    alternates: {
      canonical,
      languages: {
        [cfg.hreflang]: canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      title: `${cleanTitle} | SantoGe Technologies`,
      description: page.metaDescription,
      url: canonical,
      locale: cfg.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} | SantoGe Technologies`,
      description: page.metaDescription,
    },
  }
}

export function buildCountrySlugJsonLd(code: CountryCode, page: CountryProgrammaticPage | undefined) {
  if (!page) return null
  const cfg = COUNTRY_CONFIGS[code]
  const canonical = `https://santoge.com/${code}/${page.slug}`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://santoge.com/#organization",
        name: "SantoGe Technologies",
        url: "https://santoge.com",
        email: "hello@santoge.com",
        telephone: "+91-7708807942",
        areaServed: ["US", "GB", "AE", "CA", "AU", "EU"],
      },
      {
        "@type": "Service",
        name: page.h1,
        serviceType: page.badge,
        description: page.metaDescription,
        areaServed: {
          "@type": "Country",
          name: cfg.name,
        },
        provider: { "@id": "https://santoge.com/#organization" },
        offers: {
          "@type": "Offer",
          url: canonical,
          priceCurrency: cfg.currencyCode,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: cfg.currencyCode,
            minPrice: page.minNumericPrice,
            maxPrice: page.maxNumericPrice,
          },
        },
      },
      {
        "@type": "SoftwareApplication",
        name: `${page.badge} Software Architecture`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android, Cloud",
        offers: {
          "@type": "Offer",
          priceCurrency: cfg.currencyCode,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: cfg.currencyCode,
            minPrice: page.minNumericPrice,
            maxPrice: page.maxNumericPrice,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: `${cfg.name} Engineering`, item: `https://santoge.com/${code}` },
          { "@type": "ListItem", position: 2, name: page.badge, item: canonical },
        ],
      },
      buildFaqSchema(page.faqs),
    ],
  }
}
