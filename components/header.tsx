"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import MobileNav from "./mobile-nav"

export default function Header() {
  const pathname = usePathname()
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

  if (pathname === "/") {
    return null
  }

  return (
    <>
      {/* Mobile Navigation - Separate from header blur */}
      <MobileNav />
      
      <header className="w-full p-0 m-0 fixed top-0 left-0 right-0 z-40 bg-white backdrop-blur-none border-b border-gray-200 hidden md:block">

      {/* Desktop Navigation */}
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
