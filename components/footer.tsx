"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SITES%20and%20MEDIA%20%281%29-cbKwbdyOTOxXJGk1vS2HYZBFLTop8X.png"
                alt="SantoGe Sites & Media"
                width={150}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-gray-600 mb-6 body-font">
              Pioneering the future of digital marketing with innovative solutions and strategic excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-[#e01e1e] transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#e01e1e] transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#e01e1e] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#e01e1e] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#e01e1e] transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 heading-font">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  AI-Powered Web Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  AI Custom Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  MCP-Based AI Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  Automated Marketing Engine
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  Business Process Automation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 heading-font">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  About Us
                </Link>
              </li>
              {/* Case Studies removed */}
              <li>
                <Link
                  href="/careers"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 heading-font">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/blog"
                  className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 body-font">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0 body-font">
            &copy; {new Date().getFullYear()} SantoGe Sites & Media. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="#"
              className="text-gray-500 hover:text-[#e01e1e] text-sm transition-colors duration-300 body-font"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-gray-500 hover:text-[#e01e1e] text-sm transition-colors duration-300 body-font"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-gray-500 hover:text-[#e01e1e] text-sm transition-colors duration-300 body-font"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
