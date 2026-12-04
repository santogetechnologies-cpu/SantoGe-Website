import type React from "react"
import { TECH_LOGOS, type TechSlug } from "@/lib/tech-logos"

/** Real brand mark (simple-icons path data), used to identify technologies we build with. */
export function TechLogo({
  slug,
  size = 20,
  colored = true,
  color,
  className = "",
  style,
  decorative = false,
}: {
  slug: TechSlug
  /** hide from assistive tech when a visible label sits next to it */
  decorative?: boolean
  size?: number
  colored?: boolean
  color?: string
  className?: string
  style?: React.CSSProperties
}) {
  const logo = TECH_LOGOS[slug]
  if (!logo) return null
  // very dark brand colours (e.g. Next.js, GitHub) stay readable on light surfaces
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : logo.title}
      aria-hidden={decorative || undefined}
      className={className}
      style={{ flexShrink: 0, ...style }}
    >
      {!decorative && <title>{logo.title}</title>}
      <path d={logo.path} fill={color || (colored ? logo.hex : "currentColor")} />
    </svg>
  )
}

export function techTitle(slug: TechSlug) {
  return TECH_LOGOS[slug]?.title || slug
}

const CLOUD_DEFAULT: TechSlug[] = [
  "nextdotjs",
  "react",
  "typescript",
  "nodedotjs",
  "python",
  "fastapi",
  "django",
  "postgresql",
  "mongodb",
  "redis",
  "docker",
  "kubernetes",
  "googlecloud",
  "cloudflare",
  "terraform",
  "githubactions",
  "stripe",
  "shopify",
  "langchain",
  "huggingface",
  "flutter",
  "dotnet",
  "supabase",
  "figma",
]

/** Grayscale → brand-colour logo wall: "technologies we ship with". */
export function TechLogoCloud({
  title = "Technologies we design, build & ship with",
  logos = CLOUD_DEFAULT,
  extras = ["AWS", "Microsoft Azure", "OpenAI", "Playwright"],
}: {
  title?: string
  logos?: TechSlug[]
  /** brands without a published open-source mark, shown as text */
  extras?: string[]
}) {
  return (
    <section aria-label={title} className="sg-logo-cloud">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <span className="sg-eyebrow">{title}</span>
        <span className="sg-mono">Production experience · not endorsements</span>
      </div>
      <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
        {logos.map((slug) => (
          <li key={slug} className="sg-logo-tile" style={{ "--brand": TECH_LOGOS[slug].hex } as React.CSSProperties}>
            <TechLogo slug={slug} size={22} colored={false} decorative />
            <span>{TECH_LOGOS[slug].title}</span>
          </li>
        ))}
        {extras.map((name) => (
          <li key={name} className="sg-logo-tile sg-logo-text">
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
