"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight } from "lucide-react"

export default function MobileNav() {
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === "/"
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [clickedItem, setClickedItem] = useState<string | null>(null)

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

  // RULE #1: Keep homepage mobile nav 100% identical to original
  const menuItems = isHome
    ? [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services & Industries", href: "/services-industries" },
        { name: "Blog", href: "/blog" },
        { name: "Internships", href: "/internships" },
        { name: "Careers", href: "/careers" },
        { name: "Contact", href: "/contact" },
      ]
    : [
        { name: "Services", href: "/services" },
        { name: "Solutions", href: "/solutions" },
        { name: "Hire Developers", href: "/hire-developers" },
        { name: "Compare Options", href: "/compare" },
        { name: "Case Studies", href: "/case-studies" },
        { name: "Pricing", href: "/pricing" },
        { name: "Cost Estimator", href: "/cost-estimator" },
        { name: "Free Architecture Audit", href: "/free-architecture-audit" },
        { name: "Contact", href: "/contact" },
      ]

  const menuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
    },
    open: {
      opacity: 1,
      x: "0%",
      transition: { duration: 0.4, ease: [0.4, 0.0, 0.2, 1] },
    },
  }

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.1 + i * 0.06, duration: 0.35, ease: [0.4, 0.0, 0.2, 1] },
    }),
  }

  return (
    <div className={isHome ? "md:hidden" : "lg:hidden"}>
      <div
        className={`fixed top-0 left-0 right-0 z-50 px-4 flex items-center justify-between transition-all duration-300 pointer-events-none ${
          !isHome ? "h-16 bg-white/95 backdrop-blur-md border-b border-black/10 shadow-sm" : "py-3 bg-transparent"
        }`}
      >
        <Link href={isHome ? "/" : "/services"} className="z-50 pointer-events-auto">
          <Image
            src="/images/santoge-logo.png"
            alt="SantoGe"
            width={150}
            height={45}
            className={`h-10 w-auto transition-all duration-300 ${isOpen ? "brightness-100" : ""}`}
          />
        </Link>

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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 flex flex-col bg-white pointer-events-auto"
          >
            <div className="flex-1 flex flex-col justify-start px-8 py-6 overflow-y-auto mt-14">
              <nav className="flex flex-col space-y-5 items-start text-left w-full">
                {menuItems.map((item, i) => (
                  <motion.div key={item.name} custom={i} variants={itemVariants} className="w-full">
                    <button
                      onClick={() => {
                        setClickedItem(item.name)
                        if (isHome) {
                          setTimeout(() => {
                            setIsOpen(false)
                            window.location.href = item.href
                          }, 150)
                        } else {
                          setIsOpen(false)
                          router.push(item.href)
                        }
                      }}
                      className={`text-2xl font-bold text-gray-800 hover:text-[#e01e1e] transition-colors duration-300 flex items-center group relative overflow-hidden py-1.5 text-left w-full pl-0 ${
                        clickedItem === item.name ? "text-[#e01e1e]" : ""
                      }`}
                    >
                      <span className="mr-3">
                        <ChevronRight className="w-5 h-5 text-[#e01e1e]" />
                      </span>
                      {item.name}
                    </button>
                  </motion.div>
                ))}
              </nav>

              <motion.div variants={itemVariants} custom={menuItems.length} className="mt-10 w-full">
                <button
                  onClick={() => {
                    setClickedItem("demo")
                    if (isHome) {
                      setTimeout(() => {
                        setIsOpen(false)
                        window.location.href = "/request-demo"
                      }, 150)
                    } else {
                      setIsOpen(false)
                      router.push("/contact#estimate")
                    }
                  }}
                  className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-xl shadow-lg text-base font-bold"
                >
                  {isHome ? "Request a Demo" : "Get a Free Estimate"}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
