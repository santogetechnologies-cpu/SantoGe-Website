'use client'

import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function InternshipVerificationPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 text-center border border-[#e9e8e2]">
          {/* Verification Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-[#e01e1e]/10 rounded-full blur-xl opacity-50"></div>
              <CheckCircle className="w-24 h-24 text-[#e01e1e] relative z-10" strokeWidth={1.5} />
            </div>
          </div>

          {/* Main Content */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Internship Verified
          </h1>

          <div className="h-1 w-20 bg-[#e01e1e] mx-auto mb-8 rounded-full"></div>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            This certificate verifies that the intern has successfully completed their internship program at <span className="font-semibold text-gray-900">SantoGe Technologies</span>.
          </p>

          <div className="bg-[#FAFAF7] rounded-lg p-6 mb-8 border border-[#e9e8e2]">
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Program:</span> SantoGe Internship Program
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Status:</span>{' '}
              <span className="text-[#e01e1e] font-semibold">Verified ✓</span>
            </p>
          </div>

          <p className="text-gray-600 mb-8">
            The holder of this verification has demonstrated competence, dedication, and professionalism throughout their internship tenure at SantoGe Technologies.
          </p>

          {/* Footer Links */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-6 py-3 bg-[#111111] text-white font-semibold rounded-full hover:bg-[#e01e1e] transition-all duration-300 "
            >
              Back to Home
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 border border-[#d6d5cf] text-[#111111] font-semibold rounded-full hover:border-[#111111] transition-all duration-300"
            >
              See our services
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              For verification inquiries, please contact:{' '}
              <a href="mailto:hello@santoge.com" className="text-[#e01e1e] font-semibold">
                hello@santoge.com
              </a>
            </p>
            <p className="text-xs text-gray-400 mt-2">
              © {new Date().getFullYear()} SantoGe Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
