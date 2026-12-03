"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import MobileNav from "./mobile-nav"

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Hire Devs", href: "/hire-developers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Cost Estimator", href: "/cost-estimator" },
  { label: "About", href: "/about" },
]

export default function Header() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <MobileNav />
      <header
        className={`sg-nonhome-header w-full fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-200 hidden lg:block ${
          isScrolled ? "bg-white/95 backdrop-blur-md border-black/10 shadow-sm" : "bg-white border-gray-200"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 xl:px-6 flex items-center justify-between py-3.5 pointer-events-auto gap-4">
          <div className="logo shrink-0">
            <Link href="/" aria-label="SantoGe Technologies Home">
              <Image src="/images/santoge-logo.png" alt="SantoGe Technologies" width={165} height={50} className="h-10 w-auto" />
            </Link>
          </div>

          <ul className="flex items-center space-x-5 xl:space-x-6">
            {NAV_ITEMS.map((item) => {
              const active = item.href === "/" ? isHome : pathname === item.href || pathname.startsWith(`${item.href}/`)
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
