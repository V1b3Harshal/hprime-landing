import * as React from "react"
import { cn } from "@/lib/utils"

type DecorPosition = "top-left" | "top-right" | "bottom-right" | "bottom-left";

const positionClasses: Record<DecorPosition, string> = {
  "top-left": "top-0 left-0 -translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]",
  "top-right": "top-0 right-0 translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]",
  "bottom-right": "right-0 bottom-0 translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]",
  "bottom-left": "bottom-0 left-0 -translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]",
};

function DecorIcon({ position = "top-left", className, ...props }: { position?: DecorPosition; className?: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-10 size-3.5 shrink-0 stroke-1 stroke-zinc-500 text-zinc-500",
        positionClasses[position],
        className
      )}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

// Icons
const IconAndroid = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block text-white/80">
    <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02 1.997-3.459a.416.416 0 0 0-.72-.416l-2.022 3.503A11.33 11.33 0 0 0 12 7.85c-1.853 0-3.59.392-5.137 1.1L4.841 5.448a.416.416 0 0 0-.72-.416l1.997 3.459C2.689 11.187.343 14.659 0 18.761h24c-.344-4.102-2.69-7.574-6.118-9.44" />
  </svg>
)

const IconAndroidTV = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block text-white/80">
    <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H3V4h18v12z" />
  </svg>
)

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051c-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
)

const IconTwitter = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const IconDiscord = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block">
    <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.175 13.175 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z" />
  </svg>
)

const IconTelegram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
)

const IconReddit = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="block">
    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
  </svg>
)

interface SocialLinkProps {
  href: string
  label: string
  icon: React.ReactNode
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  return (
    <div className="relative inline-block">
      {/* Extended Borders */}
      <div className="absolute -inset-y-2.5 -left-px w-px bg-zinc-700/60 pointer-events-none" />
      <div className="absolute -inset-y-2.5 -right-px w-px bg-zinc-700/60 pointer-events-none" />
      <div className="absolute -inset-x-2.5 -top-px h-px bg-zinc-700/60 pointer-events-none" />
      <div className="absolute -right-2.5 -bottom-px -left-2.5 h-px bg-zinc-700/60 pointer-events-none" />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 text-zinc-400 bg-zinc-950/80 h-10 w-10 flex items-center justify-center outline-none cursor-pointer rounded-none"
        title={label}
      >
        {icon}
      </a>
    </div>
  )
}

interface DownloadBadgeProps {
  href: string
  title: string
  sublabel: string
  version?: string
  icon: React.ReactNode
}

function DownloadBadge({ href, title, sublabel, version, icon }: DownloadBadgeProps) {
  return (
    <div className="relative inline-block w-full">
      {/* Extended Borders */}
      <div className="absolute -inset-y-2.5 -left-px w-px bg-zinc-700/60 pointer-events-none" />
      <div className="absolute -inset-y-2.5 -right-px w-px bg-zinc-700/60 pointer-events-none" />
      <div className="absolute -inset-x-2.5 -top-px h-px bg-zinc-700/60 pointer-events-none" />
      <div className="absolute -right-2.5 -bottom-px -left-2.5 h-px bg-zinc-700/60 pointer-events-none" />

      <a
        href={href}
        download
        className="relative z-10 p-2.5 flex items-center gap-3 bg-zinc-950/90 hover:bg-zinc-900 text-white cursor-pointer outline-none rounded-none border border-white/10 hover:border-red-500/40 transition-all duration-200 group shadow-md"
        title={`Download ${title}`}
      >
        <div className="p-2 rounded bg-zinc-900 group-hover:bg-red-600 text-white transition-colors shrink-0">
          {icon}
        </div>
        <div className="flex flex-col text-left overflow-hidden">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-extrabold text-white tracking-wide truncate">{title}</span>
            {version && (
              <span className="px-1.5 py-0.5 bg-red-500/20 border border-red-500/30 text-red-400 text-[9px] font-black uppercase rounded shrink-0">
                {version}
              </span>
            )}
          </div>
          <span className="text-[10px] text-zinc-400 font-sans truncate">{sublabel}</span>
        </div>
      </a>
    </div>
  )
}

export function SiteFooter() {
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
    <footer className="w-full bg-transparent relative z-[60] px-6 md:px-16 lg:px-[9.25rem] pb-8 pt-4 md:pt-6">
      <div className="w-full max-w-[1920px] mx-auto">
        <div className="relative bg-zinc-950/80 border border-zinc-800/80 shadow-2xl bg-[radial-gradient(50%_80%_at_25%_0%,rgba(255,255,255,0.06),transparent)] select-none rounded-none">
          {/* Extended Borders */}
          <div className="absolute -inset-y-4 -left-px w-px bg-zinc-800/60 pointer-events-none" />
          <div className="absolute -inset-y-4 -right-px w-px bg-zinc-800/60 pointer-events-none" />
          <div className="absolute -inset-x-4 -top-px h-px bg-zinc-800/60 pointer-events-none" />
          <div className="absolute -right-4 -bottom-px -left-4 h-px bg-zinc-800/60 pointer-events-none" />

          {/* Corner Decor Icons */}
          <DecorIcon position="top-left" />
          <DecorIcon position="top-right" />
          <DecorIcon position="bottom-left" />
          <DecorIcon position="bottom-right" />

          {/* Main Footer Content */}
          <div className="px-6 pt-10 pb-8 sm:px-8 md:px-12 md:pt-12 md:pb-10">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-12 md:gap-8">
              
              {/* Brand Column */}
              <div className="col-span-2 md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 flex items-center justify-center md:justify-start">
                  <a href="/" className="flex-shrink-0 flex items-center opacity-60 hover:opacity-100 transition-opacity duration-300">
                    <img
                      src="/logo3.svg"
                      alt="Hprime Logo"
                      className="h-6 sm:h-8 w-auto object-contain"
                      loading="lazy"
                    />
                  </a>
                </div>
                
                <p className="text-zinc-400 mb-8 max-w-sm text-sm leading-relaxed font-sans">
                  Your All-in-One Cinema Experience. Discover trending series, global blockbusters, and hidden gems. Track, explore, and experience cinema like never before.
                </p>

                {/* Social Buttons */}
                <div className="flex items-center justify-center md:justify-start gap-3">
                  {SOCIALS.map((link, index) => (
                    <SocialLink
                      key={index}
                      href={link.href}
                      label={link.label}
                      icon={link.icon}
                    />
                  ))}
                </div>
              </div>

              {/* Column 1: Explore */}
              <div className="col-span-1 md:col-span-2 flex flex-col gap-4 font-sans">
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

              {/* Column 2: Community */}
              <div className="col-span-1 md:col-span-3 flex flex-col gap-4 font-sans">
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

              {/* Column 3: Downloads */}
              <div id="download" className="col-span-1 md:col-span-3 flex flex-col gap-4 font-sans scroll-mt-24">
                <h4 className="text-white text-sm font-semibold tracking-wider font-sans uppercase">
                  Downloads
                </h4>
                <ul className="flex flex-col gap-3 font-sans">
                  <li>
                    <a
                      href="/HPRIME-Stream-v1.0.apk"
                      download
                      className="text-zinc-400 hover:text-white text-sm transition-colors font-medium flex items-center justify-between font-sans group"
                    >
                      <span className="flex items-center gap-2">
                        <IconAndroid />
                        <span>Android Phone APK</span>
                      </span>
                      <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-bold">
                        v1.0.1
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hprime-tv-latest.apk"
                      download
                      className="text-zinc-400 hover:text-white text-sm transition-colors font-medium flex items-center justify-between font-sans group"
                    >
                      <span className="flex items-center gap-2">
                        <IconAndroidTV />
                        <span>Android TV APK</span>
                      </span>
                      <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-bold">
                        v1.0.1
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://api.hprime.xyz/v1/app/download/bundle"
                      download
                      className="text-zinc-400 hover:text-white text-sm transition-colors font-medium flex items-center justify-between font-sans group"
                    >
                      <span className="flex items-center gap-2">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-400">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>OTA Web Bundle</span>
                      </span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-bold">
                        ZIP
                      </span>
                    </a>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* Bottom Bar: Copyright & Legal (Unified layout, no separator) */}
          <div className="px-6 pb-10 pt-4 sm:px-8 md:px-12 md:pb-12">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <p className="text-zinc-500 text-sm font-sans">
                &copy; 2026 Hprime. All rights reserved.
              </p>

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
      </div>
    </footer>
  )
}
