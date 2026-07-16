import * as React from "react"
import { Button } from "./tailgrids/core/button"
import { useSquircle } from "@/lib/squircle"

// Icons
const IconAndroid = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-white/80">
    <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02 1.997-3.459a.416.416 0 0 0-.72-.416l-2.022 3.503A11.33 11.33 0 0 0 12 7.85c-1.853 0-3.59.392-5.137 1.1L4.841 5.448a.416.416 0 0 0-.72.416l1.997 3.459C2.689 11.187.343 14.659 0 18.761h24c-.344-4.102-2.69-7.574-6.118-9.44" />
  </svg>
)

const IconAndroidTV = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-white/80">
    <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H3V4h18v12z" />
  </svg>
)

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const IconTwitter = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const IconDiscord = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.175 13.175 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z" />
  </svg>
)

const IconTelegram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
)

const IconReddit = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
  </svg>
)

export function SiteFooter() {
  const outerRef = useSquircle<HTMLDivElement>({
    radius: 28,
    smoothing: 0.85,
    border: { width: 2, color: "rgba(255, 255, 255, 0.08)" }
  })

  const innerRef = useSquircle<HTMLDivElement>({
    radius: 24,
    smoothing: 0.85
  })

  const SOCIALS = [
    { href: "https://instagram.com", label: "Instagram", icon: <IconInstagram /> },
    { href: "https://twitter.com", label: "Twitter", icon: <IconTwitter /> },
    { href: "https://discord.gg", label: "Discord", icon: <IconDiscord /> },
    { href: "https://t.me", label: "Telegram", icon: <IconTelegram /> },
    { href: "https://reddit.com", label: "Reddit", icon: <IconReddit /> },
  ]

  const NAVIGATION = [
    { label: "Home", href: "/" },
    { label: "Trending", href: "#trending" },
    { label: "Features", href: "#features" },
    { label: "FAQs", href: "#faqs" },
  ]

  return (
    <footer className="w-full bg-black relative z-[60] px-6 md:px-16 lg:px-[9.25rem] pb-8 pt-2 md:pt-4 lg:pt-6">
      <div
        ref={outerRef}
        className="w-full max-w-[1920px] mx-auto overflow-hidden bg-neutral-900/30 rounded-[28px]"
      >
        <div className="p-1">
          <div
            ref={innerRef}
            className="bg-zinc-900/40 shadow-2xl rounded-[24px]"
          >
            <div className="px-6 py-10 sm:px-8 md:px-12 md:py-12">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
                
                {/* Brand Column (lg:col-span-4 matches Watermelon UI footer-3) */}
                <div className="flex flex-col items-start lg:col-span-4">
                  <div className="mb-6 flex items-center">
                    <img
                      src="/logo3.svg"
                      alt="Hprime Logo"
                      className="h-8 w-auto object-contain brightness-200"
                      loading="lazy"
                    />
                  </div>
                  
                  <p className="text-zinc-400 mb-8 max-w-sm text-sm leading-relaxed font-sans">
                    Your All-in-One Cinema Experience. Discover trending series, global blockbusters, and hidden gems. Track, explore, and experience cinema like never before.
                  </p>

                  {/* Social Buttons (h-10 w-10 rounded-xl matching Watermelon UI footer-3 style) */}
                  <div className="flex items-center gap-3">
                    {SOCIALS.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 bg-zinc-900/40 border border-white/5 hover:text-white hover:bg-zinc-800/60 h-10 w-10 flex items-center justify-center rounded-xl transition-colors duration-200 outline-none cursor-pointer"
                        title={link.label}
                      >
                        {link.icon}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right Columns Grid (lg:col-span-8 containing 3 columns matches Watermelon UI footer-3) */}
                <div className="lg:col-span-8">
                  <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
                    {/* Column 1: Explore */}
                    <div className="flex flex-col gap-4 font-sans">
                      <h4 className="text-white text-sm font-semibold tracking-wider font-sans uppercase">
                        Explore
                      </h4>
                      <ul className="flex flex-col gap-3 font-sans">
                        {NAVIGATION.map((link, index) => (
                          <li key={index} className="font-sans">
                            <a
                              href={link.href}
                              className="text-zinc-400 hover:text-white text-sm transition-colors font-medium font-sans"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 2: Connect */}
                    <div className="flex flex-col gap-4 font-sans">
                      <h4 className="text-white text-sm font-semibold tracking-wider font-sans uppercase">
                        Community
                      </h4>
                      <ul className="flex flex-col gap-3 font-sans">
                        {SOCIALS.slice(2).map((link, index) => (
                          <li key={index} className="font-sans">
                            <a
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-zinc-400 hover:text-white text-sm transition-colors font-medium flex items-center gap-2 font-sans"
                            >
                              {link.icon}
                              <span>{link.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 3: App Downloads */}
                    <div className="flex flex-col gap-4 font-sans col-span-2 md:col-span-1">
                      <h4 className="text-white text-sm font-semibold tracking-wider font-sans uppercase">
                        Downloads
                      </h4>
                      <div className="flex flex-col gap-3 font-sans w-full max-w-[240px]">
                        <a
                          href="https://app.hprime.xyz"
                          aria-label="Download Hprime App for Android Mobile"
                          className="block w-full"
                        >
                          <Button
                            variant="secondary"
                            radius={12}
                            smoothing={0.8}
                            className="w-full py-2 px-4 flex items-center gap-2 justify-start bg-zinc-900/60 hover:bg-zinc-800/80 border border-white/5"
                          >
                            <IconAndroid />
                            <div className="text-left leading-tight font-sans">
                              <span className="block text-[7px] tracking-wider uppercase text-white/40 font-bold font-sans">GET IT FOR</span>
                              <span className="block text-xs font-black text-white tracking-wide font-sans">Android Mobile</span>
                            </div>
                          </Button>
                        </a>

                        <a
                          href="https://app.hprime.xyz"
                          aria-label="Download Hprime App for Android TV & Fire TV"
                          className="block w-full"
                        >
                          <Button
                            variant="secondary"
                            radius={12}
                            smoothing={0.8}
                            className="w-full py-2 px-4 flex items-center gap-2 justify-start bg-zinc-900/60 hover:bg-zinc-800/80 border border-white/5"
                          >
                            <IconAndroidTV />
                            <div className="text-left leading-tight font-sans">
                              <span className="block text-[7px] tracking-wider uppercase text-white/40 font-bold font-sans">INSTALL ON</span>
                              <span className="block text-xs font-black text-white tracking-wide font-sans">Android TV</span>
                            </div>
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal (matching Watermelon UI footer-3 bg-muted/50) */}
        <div className="bg-neutral-950/60 px-8 py-6 md:px-12">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-zinc-500 text-sm font-sans">
              &copy; 2026 Hprime. All rights reserved.
            </p>

            {/* Crafted with love badge */}
            <div className="px-5 py-2 flex items-center gap-2 select-none rounded-full border border-white/5 bg-zinc-950/40 text-white font-sans text-xs">
              <span className="text-white/40 text-[9px] font-bold uppercase tracking-wider font-sans">Crafted with</span>
              <span className="text-sm text-[#E50914] animate-pulse font-sans">❤</span>
              <span className="text-white/40 text-[9px] font-bold uppercase tracking-wider font-sans">by</span>
              <span className="text-white font-black text-[10px] tracking-wider uppercase ml-0.5 font-sans">Harshal</span>
            </div>

            <div className="text-zinc-500 flex flex-wrap items-center gap-4 text-xs font-semibold select-none">
              <a
                href="/privacy"
                className="hover:text-white transition-colors uppercase tracking-widest font-sans"
              >
                Privacy Policy
              </a>
              <span className="bg-white/10 h-4 w-px"></span>
              <a
                href="/terms"
                className="hover:text-white transition-colors uppercase tracking-widest font-sans"
              >
                Terms
              </a>
              <span className="bg-white/10 h-4 w-px"></span>
              <a
                href="/dmca"
                className="hover:text-white transition-colors uppercase tracking-widest font-sans"
              >
                DMCA
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
