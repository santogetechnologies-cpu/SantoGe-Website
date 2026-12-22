import { CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Internship Verification - Santhiya P | SantoGe',
  description: 'Verified internship certificate for Santhiya P',
}

export default function VerificationPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-[#e9e8e2]">
          <div className="flex justify-center mb-6">
            <CheckCircle className="w-24 h-24 text-[#e01e1e]" />
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Verified Internship
          </h1>

          <div className="bg-[#FAFAF7] rounded-lg p-8 mb-8 border border-[#e9e8e2]">
            <p className="text-lg text-gray-700 mb-4">
              This is to certify that
            </p>
            <h2 className="text-3xl font-bold text-[#e01e1e] mb-4">
              Miss. SANTHIYA P
            </h2>
            <p className="text-xl text-gray-700">
              Registration Number: <span className="font-bold text-[#e01e1e]">961224631042</span>
            </p>
          </div>

          <div className="bg-[#FAFAF7] rounded-lg p-6 border border-[#e9e8e2] mb-8">
            <p className="text-lg text-gray-700">
              Has successfully completed and is verified for completing an internship program at SantoGe Technologies.
            </p>
          </div>

          <div className="text-gray-600 text-sm">
            <p>Verification Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="/" className="text-[#e01e1e] hover:text-red-700 font-semibold">
            Return to Home
          </a>
        </div>
      </div>
    </div>
  )
}
