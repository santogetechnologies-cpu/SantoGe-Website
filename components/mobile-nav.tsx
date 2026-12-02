"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight } from "lucide-react"

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [clickedItem, setClickedItem] = useState<string | null>(null)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsOpen(!isOpen)
  }

  // Updated menu items without Case Studies
  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services & Industries", href: "/services-industries" },
    { name: "Blog", href: "/blog" },
    { name: "Internships", href: "/internships" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ]

  // Animation variants
  const menuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: [0.4, 0.0, 0.2, 1],
      },
    },
    open: {
      opacity: 1,
      x: "0%",
      transition: {
        duration: 0.4,
        ease: [0.4, 0.0, 0.2, 1],
      },
    },
  }

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1 + i * 0.1,
        duration: 0.4,
        ease: [0.4, 0.0, 0.2, 1],
      },
    }),
  }

  return (
    <div className="md:hidden">
      {/* Mobile Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between transition-all duration-300 pointer-events-none ${
          scrolled || isOpen ? "bg-transparent" : "bg-transparent"
        }`}
      >
        <Link href="/" className="z-50 pointer-events-auto">
          <Image
            src="/images/santoge-logo.png"
            alt="SantoGe"
            width={150}
            height={45}
            className={`h-10 w-auto transition-all duration-300 ${isOpen ? "brightness-100" : ""}`}
          />
        </Link>

        {/* Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="z-50 flex flex-col items-center justify-center w-12 h-12 relative focus:outline-none bg-white rounded-full shadow-md pointer-events-auto cursor-pointer"
          aria-label="Toggle menu"
          type="button"
        >
          <span
            className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-out ${
              isOpen ? "bg-black rotate-45 translate-y-1" : "bg-black"
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 rounded-full mt-1 transition-all duration-300 ease-out ${
              isOpen ? "bg-black opacity-0" : "bg-black"
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 rounded-full mt-1 transition-all duration-300 ease-out ${
              isOpen ? "bg-black -rotate-45 -translate-y-1" : "bg-black"
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 flex flex-col bg-white pointer-events-auto"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-[#e01e1e]/10 to-[#ff6b8b]/10 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gradient-to-tr from-[#e01e1e]/10 to-[#ff6b8b]/10 blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

            <div className="flex-1 flex flex-col justify-start px-8 py-6 overflow-y-auto mt-10">
              <nav className="flex flex-col space-y-8 items-start text-left w-full">
                {menuItems.map((item, i) => (
                  <motion.div key={item.name} custom={i} variants={itemVariants} className="w-full">
                    <button
                      onClick={() => {
                        setClickedItem(item.name)
                        setTimeout(() => {
                          setIsOpen(false)
                          window.location.href = item.href
                        }, 200)
                      }}
                      className={`text-3xl font-bold text-gray-800 hover:text-[#e01e1e] transition-colors duration-300 flex items-center group relative overflow-hidden py-2 text-left w-full pl-0 ${
                        clickedItem === item.name ? "text-[#e01e1e]" : ""
                      }`}
                    >
                      <span
                        className={`absolute left-0 h-full bg-gradient-to-r from-[#e01e1e]/10 to-[#ff6b8b]/10 rounded-lg -z-10 transition-all duration-500 ${
                          clickedItem === item.name ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      ></span>
                      <span
                        className={`mr-4 transition-opacity duration-300 ${
                          clickedItem === item.name ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        <ChevronRight className="w-6 h-6 text-[#e01e1e]" />
                      </span>
                      {item.name}
                    </button>
                  </motion.div>
                ))}
              </nav>

              <motion.div variants={itemVariants} custom={menuItems.length} className="mt-16 w-full">
                <button
                  onClick={() => {
                    setClickedItem("demo")
                    setTimeout(() => {
                      setIsOpen(false)
                      window.location.href = "/request-demo"
                    }, 200)
                  }}
                  className={`w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-xl hover:shadow-[0_8px_20px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-bold relative overflow-hidden group ${
                    clickedItem === "demo" ? "shadow-[0_8px_20px_rgba(224,30,30,0.4)]" : ""
                  }`}
                >
                  <span
                    className={`absolute inset-0 w-full h-full bg-gradient-to-r from-[#ff6b8b] to-[#e01e1e] transition-opacity duration-500 ${
                      clickedItem === "demo" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  ></span>
                  <span className="relative z-10">Request a Demo</span>
                </button>
              </motion.div>

              <motion.div variants={itemVariants} custom={menuItems.length + 1} className="mt-16 flex space-x-6">
                {[
                  { name: "Twitter", icon: "ri-twitter-x-fill" },
                  { name: "Facebook", icon: "ri-facebook-fill" },
                  { name: "Instagram", icon: "ri-instagram-fill" },
                  { name: "LinkedIn", icon: "ri-linkedin-fill" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={`#${social.name.toLowerCase()}`}
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-[#e01e1e]/10 to-[#ff6b8b]/10 flex items-center justify-center hover:from-[#e01e1e] hover:to-[#ff6b8b] hover:text-white transition-all duration-500 group"
                  >
                    <i className={`${social.icon} text-xl group-hover:text-white text-gray-700`}></i>
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Animated circles */}
            <div className="absolute bottom-10 right-10 w-20 h-20 rounded-full border border-[#e01e1e]/20 animate-pulse"></div>
            <div className="absolute top-1/4 left-10 w-12 h-12 rounded-full border border-[#ff6b8b]/20 animate-pulse delay-300"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
