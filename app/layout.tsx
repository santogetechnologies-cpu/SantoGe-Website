import type React from "react"
import type { Metadata, Viewport } from "next"
import { Urbanist, Inter_Tight, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-urbanist",
  display: "swap",
  preload: true,
})

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["200", "600"],
  variable: "--font-inter-tight",
  display: "swap",
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: true,
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF7",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://santoge.com"),
  title: {
    default: "SantoGe Technologies | AI-Powered Digital Solutions & Software Engineering",
    template: "%s | SantoGe Technologies",
  },
  description:
    "SantoGe Technologies designs and engineers high-performance web applications, custom software, MCP-based AI systems, and business automation from Thiruvananthapuram, Kerala and the UK.",
  keywords: [
    "SantoGe Technologies",
    "AI software development",
    "custom web applications",
    "business process automation",
    "MCP AI systems",
    "LLM integration",
    "AI development company Kerala",
    "Thiruvananthapuram software company",
    "enterprise AI engineering",
    "custom software UK India",
  ],
  authors: [{ name: "SantoGe Technologies", url: "https://santoge.com" }],
  creator: "SantoGe Technologies",
  publisher: "SantoGe Technologies",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://santoge.com",
    siteName: "SantoGe Technologies",
    title: "SantoGe Technologies | AI-Powered Digital Solutions & Software Engineering",
    description:
      "Web applications, custom software, and AI systems engineered with precision by SantoGe Technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SantoGe Technologies | AI-Powered Digital Solutions & Software Engineering",
    description:
      "Web applications, custom software, and AI systems engineered with precision by SantoGe Technologies.",
  },
  verification: {
    google: "google53d09b915fc6b394",
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://santoge.com/#organization",
      name: "SantoGe Technologies",
      url: "https://santoge.com",
      logo: {
        "@type": "ImageObject",
        url: "https://santoge.com/images/santoge-logo.png",
      },
      description:
        "Software engineering and AI systems company specializing in web applications, custom software, MCP-based AI systems, and business automation.",
      email: "hello@santoge.com",
      telephone: "+91-7708807942",
      address: {
        "@type": "PostalAddress",
        streetAddress: "4th Floor, Capital Towers, Statue, Palayam",
        addressLocality: "Thiruvananthapuram",
        addressRegion: "Kerala",
        postalCode: "695001",
        addressCountry: "IN",
      },
      areaServed: ["IN", "GB", "US", "AE"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-7708807942",
        contactType: "customer service",
        email: "hello@santoge.com",
        availableLanguage: ["English"],
      },
      sameAs: [
        "https://twitter.com/santoge",
        "https://facebook.com/santoge",
        "https://linkedin.com/company/santoge",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://santoge.com/#website",
      url: "https://santoge.com",
      name: "SantoGe Technologies",
      publisher: { "@id": "https://santoge.com/#organization" },
      inLanguage: "en-US",
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${urbanist.className} ${urbanist.variable} ${interTight.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="geo.region" content="IN-KL" />
        <meta name="geo.placename" content="Thiruvananthapuram" />
        <meta name="geo.position" content="8.5241;76.9366" />
        <meta name="ICBM" content="8.5241, 76.9366" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${urbanist.className} font-sans antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  )
}
