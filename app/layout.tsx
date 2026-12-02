import type React from "react"
import type { Metadata } from "next"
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

export const metadata: Metadata = {
  title: "SantoGe Technologies | AI-Powered Digital Solutions & Automation Systems",
  description:
    "Leading AI technology company in Thiruvananthapuram, Kerala. Specializing in AI-powered web systems, custom software development, MCP-based AI systems, automated marketing engines, and business process automation.",
  keywords:
    "AI technology, artificial intelligence, web development, custom software, automation, digital solutions, Thiruvananthapuram, Kerala, India, machine learning, AI systems, business automation",
  authors: [{ name: "SantoGe Technologies" }],
  creator: "SantoGe Technologies",
  publisher: "SantoGe Technologies",
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://santoge.com",
    siteName: "SantoGe Technologies",
    title: "SantoGe Technologies | AI-Powered Digital Solutions & Automation Systems",
    description:
      "Leading AI technology company in Thiruvananthapuram, Kerala. Specializing in AI-powered web systems, custom software development, and business automation.",
    images: [
      {
        url: "/images/santoge-logo.png",
        width: 1200,
        height: 630,
        alt: "SantoGe Technologies - AI-Powered Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SantoGe Technologies | AI-Powered Digital Solutions",
    description:
      "Leading AI technology company in Thiruvananthapuram, Kerala. Specializing in AI-powered web systems and automation.",
    images: ["/images/santoge-logo.png"],
  },
  alternates: {
    canonical: "https://santoge.com",
  },
  verification: {
    google: "google53d09b915fc6b394",
  },
  generator: "v0.dev",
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
        <link rel="canonical" href="https://santoge.com" />
        <meta name="geo.region" content="IN-KL" />
        <meta name="geo.placename" content="Thiruvananthapuram" />
        <meta name="geo.position" content="8.5241;76.9366" />
        <meta name="ICBM" content="8.5241, 76.9366" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "SantoGe Technologies",
              url: "https://santoge.com",
              logo: "https://santoge.com/images/santoge-logo.png",
              description:
                "Leading AI technology company specializing in AI-powered web systems, custom software development, and business automation.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "4th Floor, Capital Towers, Statue, Palayam",
                addressLocality: "Thiruvananthapuram",
                addressRegion: "Kerala",
                postalCode: "695001",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-7708807942",
                contactType: "customer service",
                email: "hello@santoge.com",
              },
              sameAs: [
                "https://twitter.com/santoge",
                "https://facebook.com/santoge",
                "https://linkedin.com/company/santoge",
              ],
            }),
          }}
        />
      </head>
      <body className={`${urbanist.className} font-sans antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  )
}
