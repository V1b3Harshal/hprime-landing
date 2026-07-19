import React from "react"
import { Button } from "@/components/tailgrids/core/button"

export function HeroCtaButton() {
  const appUrl = import.meta.env.PUBLIC_APP_URL || "/app"

  const handleLaunch = () => {
    window.location.href = appUrl
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center mt-4">
      <Button
        onClick={handleLaunch}
        variant="primary"
        radius={24}
        smoothing={0.85}
        className="bg-[#E50914] hover:bg-[#b20710] text-white font-bold text-base md:text-lg px-8 py-3.5 tracking-wide transition-all duration-300 ease-out group flex items-center justify-center gap-3 shadow-lg shadow-[#E50914]/20"
      >
        <span>Stream Now</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </Button>
    </div>
  )
}
