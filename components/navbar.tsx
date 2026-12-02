"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Mirror header: no Case Studies, no dropdowns
  const links = [
    { label: "Home", href: "/" },
    { label: "Services & Industries", href: "/services-industries" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Internships", href: "/internships" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/santoge-logo.png"
            alt="SantoGe Sites & Media"
            width={150}
            height={50}
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-gray-700 hover:text-[#e01e1e] transition-all duration-300 text-sm uppercase tracking-wider"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="px-6 py-2 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300 text-sm uppercase tracking-wider"
          >
            Let&apos;s Talk
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-900" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg py-4">
          <nav className="container mx-auto px-4 flex flex-col space-y-4">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-[#e01e1e] py-2 hover:pl-2 transition-all duration-300 text-sm uppercase tracking-wider"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-6 py-2 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300 text-sm uppercase tracking-wider inline-block w-fit"
              onClick={() => setIsMenuOpen(false)}
            >
              Let&apos;s Talk
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
