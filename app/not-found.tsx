import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2D3436] via-[#1e2426] to-[#2D3436] p-4">
      <div className="text-center max-w-2xl">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <h1 className="text-[150px] md:text-[200px] font-bold text-[#F5F3EF]/10 leading-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl animate-bounce">🔍</div>
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-[#F5F3EF] mb-4">
          Page Not Found
        </h2>
        <p className="text-[#B2BEC3] text-lg mb-8 max-w-md mx-auto">
          Oops! The page you're looking for seems to have wandered off into the digital void.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#F5F3EF] text-[#2D3436] px-8 py-3 rounded-xl hover:bg-white transition font-semibold shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <Home size={20} />
            Go Home
          </Link>
          
          <button
            onClick={() => typeof window !== 'undefined' && window.history.back()}
            className="inline-flex items-center gap-2 bg-white/10 text-[#F5F3EF] px-8 py-3 rounded-xl hover:bg-white/20 transition font-semibold border border-white/20"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-[#B2BEC3] text-sm mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/login"
              className="text-[#F5F3EF] hover:text-white transition text-sm underline"
            >
              Login
            </Link>
            <span className="text-white/20">•</span>
            <Link
              href="/dashboard"
              className="text-[#F5F3EF] hover:text-white transition text-sm underline"
            >
              Dashboard
            </Link>
            <span className="text-white/20">•</span>
            <Link
              href="/demo/qr-showcase"
              className="text-[#F5F3EF] hover:text-white transition text-sm underline"
            >
              QR Showcase
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
