'use client'

import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function InternshipVerificationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center border border-gray-200">
          {/* Verification Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-green-100 rounded-full blur-xl opacity-50"></div>
              <CheckCircle className="w-24 h-24 text-green-500 relative z-10" strokeWidth={1.5} />
            </div>
          </div>

          {/* Main Content */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Internship Verified
          </h1>

          <div className="h-1 w-20 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8 rounded-full"></div>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            This certificate verifies that the intern has successfully completed their internship program at <span className="font-semibold text-gray-900">SantoGe Technologies</span>.
          </p>

          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 mb-8 border border-red-200">
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Program:</span> SantoGe Internship Program
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Status:</span>{' '}
              <span className="text-green-600 font-semibold">Verified ✓</span>
            </p>
          </div>

          <p className="text-gray-600 mb-8">
            The holder of this verification has demonstrated competence, dedication, and professionalism throughout their internship tenure at SantoGe Technologies.
          </p>

          {/* Footer Links */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Back to Home
            </Link>
            <Link
              href="/internships"
              className="px-6 py-3 border-2 border-red-500 text-red-500 font-semibold rounded-lg hover:bg-red-50 transition-all duration-300"
            >
              View Internship Program
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              For verification inquiries, please contact:{' '}
              <a href="mailto:info@santoge.com" className="text-red-500 hover:text-red-600 font-semibold">
                info@santoge.com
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
