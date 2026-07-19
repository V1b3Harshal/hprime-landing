import React from "react"
import { Button } from "@/components/tailgrids/core/button"

export function HeroCtaButton() {
  const appUrl = import.meta.env.PUBLIC_APP_URL || "/app"

  const handleLaunch = () => {
    window.location.href = appUrl
  }

  return (
    <div className="flex flex-col items-center gap-5 text-center mt-4">
      {/* Clean Button */}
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

      {/* Avatar Social Proof Section */}
      <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
        <div className="flex -space-x-2 overflow-hidden">
          <img
            className="inline-block h-6 w-6 rounded-full ring-2 ring-black object-cover"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="User 1"
          />
          <img
            className="inline-block h-6 w-6 rounded-full ring-2 ring-black object-cover"
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
            alt="User 2"
          />
          <img
            className="inline-block h-6 w-6 rounded-full ring-2 ring-black object-cover"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
            alt="User 3"
          />
          <img
            className="inline-block h-6 w-6 rounded-full ring-2 ring-black object-cover"
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
            alt="User 4"
          />
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-white/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Instant 4K Streaming • 1-Click Access</span>
        </div>
      </div>
    </div>
  )
}
