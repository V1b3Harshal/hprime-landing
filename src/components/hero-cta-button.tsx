import React from "react"
import { Button } from "@/components/tailgrids/core/button"

export function HeroCtaButton() {
  const handleLaunch = () => {
    window.location.href = "/app"
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center mt-6">
      <div className="group relative inline-flex items-center justify-center">
        {/* Subtle Ambient Red Glow */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#E50914] via-rose-500 to-[#E50914] opacity-70 blur-lg transition duration-500 group-hover:opacity-100 group-hover:blur-xl"></div>

        <Button
          onClick={handleLaunch}
          variant="primary"
          radius={32}
          smoothing={0.9}
          className="relative flex items-center justify-center gap-3 bg-[#E50914] hover:bg-[#b20710] text-white font-extrabold text-base md:text-lg px-8 py-4 tracking-wide transition-all duration-300 transform active:scale-95 shadow-2xl"
        >
          <span>Stream Now</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </Button>
      </div>

      <p className="text-xs font-medium text-white/60 tracking-tight">
        Instant 4K streaming • 1-Click Social Access • No credit card required
      </p>
    </div>
  )
}
