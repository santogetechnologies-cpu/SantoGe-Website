"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Send, ChevronUp, Mail, Phone, MapPin } from "lucide-react"

export default function FuturisticFooter() {
  const [email, setEmail] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const footerRef = useRef<HTMLDivElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Newsletter subscription logic would go here
    alert("Thanks for subscribing! This is a demo.")
    setEmail("")
  }

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // Show scroll-to-top button when scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  // Animation for footer elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("footer-reveal")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (footerRef.current) observer.observe(footerRef.current)

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current)
    }
  }, [])

  return (
    <footer ref={footerRef} className="light-footer">
      {/* Light-themed background elements */}
      <div className="light-footer-bg">
        <div className="light-footer-grid"></div>
        <div className="light-footer-circle light-footer-circle-1"></div>
        <div className="light-footer-circle light-footer-circle-2"></div>
        <div className="light-footer-line light-footer-line-1"></div>
        <div className="light-footer-line light-footer-line-2"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main footer content */}
        <div className="light-footer-content">
          <div className="light-footer-brand">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/santoge-logo.png"
                alt="SantoGe Technologies"
                width={150}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <p className="light-footer-tagline">
              SantoGe Technologies – Empowering Businesses with AI-Driven Digital Infrastructure
            </p>
            <div className="light-footer-social">
              <a href="#" className="light-social-icon">
                <span className="sr-only">X (Twitter)</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                </svg>
              </a>
              <a href="#" className="light-social-icon">
                <span className="sr-only">Facebook</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="light-social-icon">
                <span className="sr-only">Instagram</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="light-social-icon">
                <span className="sr-only">LinkedIn</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          <div className="light-footer-links">
            <div className="light-footer-group">
              <h3 className="light-footer-heading">AI Solutions</h3>
              <ul className="light-footer-menu">
                <li>
                  <Link href="#">AI Web Systems</Link>
                </li>
                <li>
                  <Link href="#">Custom AI Software</Link>
                </li>
                <li>
                  <Link href="#">MCP-Based Systems</Link>
                </li>
                <li>
                  <Link href="#">Process Automation</Link>
                </li>
              </ul>
            </div>

            <div className="light-footer-group">
              <h3 className="light-footer-heading">Company</h3>
              <ul className="light-footer-menu">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/case-studies">Case Studies</Link>
                </li>
                <li>
                  <Link href="#">AI Team</Link>
                </li>
                <li>
                  <Link href="/careers">Careers</Link>
                </li>
              </ul>
            </div>

            <div className="light-footer-group">
              <h3 className="light-footer-heading">Contact</h3>
              <ul className="light-footer-contact">
                <li>
                  <Mail className="light-footer-icon" />
                  <span>hello@santoge.com</span>
                </li>
                <li>
                  <Phone className="light-footer-icon" />
                  <span>9965050878</span>
                </li>
                <li>
                  <MapPin className="light-footer-icon" />
                  <span>4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001</span>
                </li>
              </ul>
            </div>

            <div className="light-footer-group">
              <h3 className="light-footer-heading">AI Insights</h3>
              <p className="light-footer-text">Stay updated with the latest AI trends and automation insights</p>
              <form onSubmit={handleSubmit} className="light-footer-form">
                <div className="light-input-group">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="light-input"
                    required
                  />
                  <button type="submit" className="light-button">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="light-footer-bottom">
          <p className="light-copyright">
            &copy; {new Date().getFullYear()} SantoGe Technologies. All rights reserved.
          </p>
          <div className="light-footer-legal">
            <Link href="#">Terms</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">AI Ethics</Link>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`light-scroll-top ${isVisible ? "visible" : ""}`}
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </footer>
  )
}
