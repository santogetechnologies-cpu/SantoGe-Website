"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import MobileNav from "./mobile-nav"

export default function Header() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // RULE #1: Keep the homepage header 100% identical to the original
  if (isHome) {
    return (
      <>
        <MobileNav />
        <header className="w-full p-0 m-0 fixed top-0 left-0 right-0 z-40 bg-white backdrop-blur-none border-b border-gray-200 hidden md:block">
          <nav className="hidden md:flex w-full px-4 items-center justify-between py-4 pointer-events-auto">
            <div className="logo">
              <Link href="/">
                <Image src="/images/santoge-logo.png" alt="SantoGe" width={200} height={60} className="h-12 w-auto" />
              </Link>
            </div>

            <ul className="flex items-center space-x-8">
              <li>
                <Link
                  href="/"
                  className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services-industries"
                  className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                >
                  Services & Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/internships"
                  className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                >
                  Internships
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                >
                  Careers
                </Link>
              </li>
            </ul>

            <div>
              <Link
                href="/request-demo"
                className="btn gradient-button px-6 py-2 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:bg-red-700 transition-all duration-300 text-sm uppercase tracking-wider heading-font"
              >
                Request a demo
              </Link>
            </div>
          </nav>
        </header>
      </>
    )
  }

  // Non-home B2B international conversion header (lg:block prevents tablet 768-1023px nav overflow while MobileNav handles lg:hidden)
  return (
    <>
      <MobileNav />
      <header
        className={`w-full fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-200 hidden lg:block ${
          isScrolled ? "bg-white/95 backdrop-blur-md border-black/10 shadow-sm" : "bg-white border-gray-200"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 xl:px-6 flex items-center justify-between py-3.5 pointer-events-auto gap-4">
          <div className="logo shrink-0">
            <Link href="/services" aria-label="SantoGe Technologies Services">
              <Image src="/images/santoge-logo.png" alt="SantoGe Technologies" width={165} height={50} className="h-10 w-auto" />
            </Link>
          </div>

          <ul className="flex items-center space-x-5 xl:space-x-6">
            {[
              { label: "Services", href: "/services" },
              { label: "Niches", href: "/niches" },
              { label: "Hire Devs", href: "/hire-developers" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Pricing", href: "/pricing" },
              { label: "Cost Estimator", href: "/cost-estimator" },
              { label: "Free Audit", href: "/free-architecture-audit" },
            ].map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap transition-colors duration-200 text-xs uppercase tracking-wider font-medium ${
                      active ? "text-[#e01e1e]" : "text-gray-700 hover:text-[#e01e1e]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="shrink-0">
            <Link
              href="/contact#estimate"
              className="whitespace-nowrap btn gradient-button px-4 xl:px-5 py-2.5 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-full hover:shadow-lg transition-all duration-300 text-xs font-semibold uppercase tracking-wider"
            >
              Get Free Estimate
            </Link>
          </div>
        </nav>
      </header>
    </>
  )
}
