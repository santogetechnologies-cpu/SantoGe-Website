/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
  },
  async redirects() {
    return [
      {
        source: "/uae",
        destination: "/ae",
        statusCode: 301,
      },
      {
        source: "/uae/:path*",
        destination: "/ae/:path*",
        statusCode: 301,
      },
      ...[
        "seo-strategy-overhaul",
        "content-strategy-development",
        "e-commerce-transformation",
        "brand-identity-redesign",
        "analytics-implementation",
        "digital-marketing-campaign",
      ].map((slug) => ({
        source: `/case-studies/${slug}`,
        destination: "/case-studies",
        statusCode: 301,
      })),
      {
        source: "/internships",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/internships/:path*",
        destination: "/services",
        statusCode: 301,
      },
    ]
  },
}

export default nextConfig
