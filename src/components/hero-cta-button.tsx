import React from "react"
import { Button } from "@/components/tailgrids/core/button"

export function HeroCtaButton() {
  const handleLaunch = () => {
    const downloadEl = document.getElementById("download")
    if (downloadEl) {
      downloadEl.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = "/HPRIME-Stream-v1.0.apk"
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center mt-4">
      {/* Clean Download App Button */}
      <Button
        onClick={handleLaunch}
        variant="primary"
        radius={24}
        smoothing={0.85}
        className="bg-[#E50914] hover:bg-[#b20710] text-white font-bold text-base md:text-lg px-8 py-3.5 tracking-wide transition-all duration-300 ease-out group flex items-center justify-center gap-3 shadow-lg shadow-[#E50914]/20"
      >
        <span>Download App</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      </Button>

      {/* Premium Social Proof Avatar Section (Exact Original) */}
      <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 select-none">
        {/* Avatar Stack */}
        <div className="flex -space-x-3">
          <img
            className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=64&h=64&q=80"
            alt="Active Member Portrait"
            width={32}
            height={32}
            decoding="async"
          />
          <img
            className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64&q=80"
            alt="Active Member Portrait"
            width={32}
            height={32}
            decoding="async"
          />
          <img
            className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=64&h=64&q=80"
            alt="Active Member Portrait"
            width={32}
            height={32}
            decoding="async"
          />
          <img
            className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
            src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=64&h=64&q=80"
            alt="Active Member Portrait"
            width={32}
            height={32}
            decoding="async"
          />
          <img
            className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
            src="https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=64&h=64&q=80"
            alt="Active Member Portrait"
            width={32}
            height={32}
            decoding="async"
          />
        </div>

        {/* Subtitle Text */}
        <div className="flex items-center gap-2 text-zinc-400 text-xs sm:text-sm font-medium tracking-wide">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>
            Joined by <strong className="text-white font-semibold">18,240+</strong> movie lovers this week
          </span>
        </div>
      </div>
    </div>
  )
}
