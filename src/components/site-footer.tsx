import * as React from "react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FOOTER_STYLES = `
.hprime-footer-root {
  font-family: 'Netflix Sans', ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  --fp-pill-bg:        rgba(255,255,255,0.04);
  --fp-pill-bg2:       rgba(255,255,255,0.01);
  --fp-pill-border:    rgba(255,255,255,0.08);
  --fp-pill-shadow:    rgba(0,0,0,0.6);
  --fp-pill-highlight: rgba(255,255,255,0.08);
  --fp-pill-inset:     rgba(0,0,0,0.8);
  --fp-pill-bg-h:      rgba(255,255,255,0.08);
  --fp-pill-border-h:  rgba(255,255,255,0.2);
  --fp-pill-shadow-h:  rgba(0,0,0,0.8);
  --fp-pill-hi-h:      rgba(255,255,255,0.15);
}

@keyframes fp-breathe {
  0%   { transform: translate(-50%,-50%) scale(1.0);    opacity: 0.4; }
  100% { transform: translate(-50%,-50%) scale(1.15); opacity: 0.75; }
}
@keyframes fp-heartbeat {
  0%,100% { transform:scale(1);    filter:drop-shadow(0 0 5px rgba(229,9,20,0.4)); }
  15%,45% { transform:scale(1.22); filter:drop-shadow(0 0 10px rgba(229,9,20,0.8)); }
  30%     { transform:scale(1); }
}

.fp-breathe   { animation: fp-breathe 10s ease-in-out infinite alternate; }
.fp-heartbeat { animation: fp-heartbeat 2.2s cubic-bezier(0.25,1,0.5,1) infinite; }

.fp-grid {
  background-size: 48px 48px;
  background-image:
    linear-gradient(to right,  rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
}

.fp-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(229,9,20,0.12) 0%,
    rgba(80,10,10,0.08) 45%,
    transparent 75%
  );
}

.fp-pill {
  background: linear-gradient(145deg, var(--fp-pill-bg) 0%, var(--fp-pill-bg2) 100%);
  box-shadow: 0 6px 20px -8px var(--fp-pill-shadow), inset 0 1px 1px var(--fp-pill-highlight), inset 0 -1px 2px var(--fp-pill-inset);
  border: 1px solid var(--fp-pill-border);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
}
.fp-pill:hover {
  background: linear-gradient(145deg, var(--fp-pill-bg-h) 0%, var(--fp-pill-bg2) 100%);
  border-color: var(--fp-pill-border-h);
  box-shadow: 0 12px 24px -8px var(--fp-pill-shadow-h), inset 0 1px 1px var(--fp-pill-hi-h);
  color: #ffffff;
}

.fp-giant-text {
  font-size: clamp(60px, 14vw, 240px);
  line-height: 0.85;
  font-weight: 900;
  letter-spacing: -0.06em;
  background: linear-gradient(180deg, #ffffff 0%, #cbd5e1 45%, #475569 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  opacity: 0.007;
  user-select: none;
  pointer-events: none;
}

.fp-heading-glow {
  background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.5) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 24px rgba(255,255,255,0.12));
}

.fp-badge-button {
  background: linear-gradient(180deg, #16161a 0%, #0c0c0e 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 12px;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.5), inset 0 1px 0px rgba(255,255,255,0.05);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.fp-badge-button:hover {
  background: linear-gradient(180deg, #1e1e24 0%, #101013 100%);
  border-color: rgba(229, 9, 20, 0.45);
  box-shadow: 0 12px 30px -4px rgba(229, 9, 20, 0.12), inset 0 1px 0px rgba(255,255,255,0.1);
  transform: translateY(-2px);
}
.fp-badge-button:active {
  transform: translateY(0);
}

.fp-icon-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #0d0d0f;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.4);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  text-decoration: none;
}
.fp-icon-btn:hover {
  background: #141417;
  border-color: rgba(229, 9, 20, 0.45);
  color: #ffffff;
  box-shadow: 0 8px 20px -4px rgba(229, 9, 20, 0.15);
  transform: translateY(-2px);
}
.fp-icon-btn:active {
  transform: translateY(0);
}

.fp-love-badge {
  background: #0d0d0f;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.4);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.fp-love-badge:hover {
  background: #141417;
  border-color: rgba(255, 255, 255, 0.16);
  box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
}

.fp-top-btn {
  background: #0d0d0f;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.4);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  color: rgba(255, 255, 255, 0.45);
}
.fp-top-btn:hover {
  background: #141417;
  border-color: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  box-shadow: 0 8px 20px -4px rgba(0, 0, 0, 0.5);
  transform: translateY(-1px);
}
.fp-top-btn:active {
  transform: translateY(0);
}



`;

// ── Icons ────────────────────────────────────────────────────────────────────
const IconAndroid = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-white/80">
    <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02 1.997-3.459a.416.416 0 0 0-.72-.416l-2.022 3.503A11.33 11.33 0 0 0 12 7.85c-1.853 0-3.59.392-5.137 1.1L4.841 5.448a.416.416 0 0 0-.72.416l1.997 3.459C2.689 11.187.343 14.659 0 18.761h24c-.344-4.102-2.69-7.574-6.118-9.44"/>
  </svg>
);
const IconAndroidTV = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-white/80">
    <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H3V4h18v12z"/>
  </svg>
);
const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);
const IconTwitter = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const IconDiscord = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
    <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.175 13.175 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"/>
  </svg>
);
const IconTelegram = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);
const IconReddit = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
  </svg>
);
const IconChevronUp = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7"/>
  </svg>
);

// ── Magnetic wrapper ─────────────────────────────────────────────────────────
type MagProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: keyof React.JSX.IntrinsicElements | React.ElementType;
    className?: string;
    children?: React.ReactNode;
  };

const MagBtn = React.forwardRef<HTMLElement, MagProps>(
  ({ as: Tag = "button", className = "", children, ...rest }, fwdRef) => {
    const Component = Tag as React.ElementType;
    const localRef = useRef<HTMLElement>(null);

    useGSAP(() => {
      const el = localRef.current;
      if (!el) return;
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25, scale: 1.04, duration: 0.35, ease: "power2.out" });
      };
      const onLeave = () => gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1,0.3)" });
      el.addEventListener("mousemove", onMove as EventListener);
      el.addEventListener("mouseleave", onLeave);
      return () => { el.removeEventListener("mousemove", onMove as EventListener); el.removeEventListener("mouseleave", onLeave); };
    }, { scope: localRef });

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as React.RefObject<HTMLElement | null>).current = node;
          if (typeof fwdRef === "function") fwdRef(node);
          else if (fwdRef) (fwdRef as React.RefObject<HTMLElement | null>).current = node;
        }}
        className={`cursor-pointer ${className}`}
        {...(rest as object)}
      >
        {children}
      </Component>
    );
  }
);
MagBtn.displayName = "MagBtn";

// ── Main export ──────────────────────────────────────────────────────────────
export function SiteFooter() {
  const wrapperRef  = useRef<HTMLDivElement>(null);
  const giantRef    = useRef<HTMLDivElement>(null);
  const headingRef  = useRef<HTMLHeadingElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!wrapperRef.current) return;

    // Giant text parallax — scrub is fine, it's decorative
    gsap.fromTo(giantRef.current,
      { y: "6vh", scale: 0.9, opacity: 0 },
      { y: "0vh", scale: 1, opacity: 1, ease: "power1.out",
        scrollTrigger: { trigger: wrapperRef.current, start: "top 95%", end: "bottom bottom", scrub: 1.0 } }
    );

    // Content reveal — fire-once so it always plays regardless of scroll distance
    gsap.fromTo([headingRef.current, contentRef.current],
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: wrapperRef.current, start: "top 85%", toggleActions: "play none none none", once: true } }
    );
  }, { scope: wrapperRef });

  const SOCIALS = [
    { href: "https://instagram.com", label: "Instagram", icon: <IconInstagram /> },
    { href: "https://twitter.com",   label: "Twitter",   icon: <IconTwitter />   },
    { href: "https://discord.gg",    label: "Discord",   icon: <IconDiscord />   },
    { href: "https://t.me",          label: "Telegram",  icon: <IconTelegram />  },
    { href: "https://reddit.com",    label: "Reddit",    icon: <IconReddit />    },
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FOOTER_STYLES }} />

      {/* Curtain wrapper — Premium and responsive height */}
      <div
        ref={wrapperRef}
        className="relative w-full min-h-[390px] sm:min-h-[340px] md:min-h-[360px]"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer
          className="hprime-footer-root fixed bottom-0 left-0 w-full flex flex-col justify-between overflow-hidden bg-black text-white min-h-[390px] sm:min-h-[340px] md:min-h-[360px]"
          aria-label="Site footer"
        >
          {/* Aurora glow effect */}
          <div className="fp-aurora fp-breathe absolute left-1/2 top-1/2 h-[45vh] w-[65vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[70px] pointer-events-none z-0" />
          
          {/* Grid pattern overlay */}
          <div className="fp-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Giant watermark: Modern, Solid Metallic finish */}
          <div
            ref={giantRef}
            className="fp-giant-text absolute bottom-[-1vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 select-none"
            aria-hidden="true"
          >
            HPRIME
          </div>

          {/* Main active content area */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-4 sm:mt-8 w-full max-w-4xl mx-auto">
            <h2
              ref={headingRef}
              className="fp-heading-glow text-3xl md:text-4xl font-extrabold tracking-tight mb-3 sm:mb-5 text-center leading-tight"
            >
              Ready to explore?
            </h2>

            <div ref={contentRef} className="flex flex-col items-center gap-4 sm:gap-6 w-full">
              {/* Premium Android Phone and TV Download Badges */}
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-lg">
                <MagBtn
                  as="a"
                  href="https://app.hprime.xyz"
                  aria-label="Download Hprime App for Android Mobile"
                  className="fp-badge-button w-full max-w-[260px] sm:max-w-none sm:w-auto sm:flex-1 justify-center sm:justify-start"
                >
                  <IconAndroid />
                  <div className="text-left leading-tight">
                    <span className="block text-[8px] tracking-wider uppercase text-white/40 font-bold">GET IT FOR</span>
                    <span className="block text-xs font-black text-white tracking-wide">Android Mobile</span>
                  </div>
                </MagBtn>

                <MagBtn
                  as="a"
                  href="https://app.hprime.xyz"
                  aria-label="Download Hprime App for Android TV & Fire TV"
                  className="fp-badge-button w-full max-w-[260px] sm:max-w-none sm:w-auto sm:flex-1 justify-center sm:justify-start"
                >
                  <IconAndroidTV />
                  <div className="text-left leading-tight">
                    <span className="block text-[8px] tracking-wider uppercase text-white/40 font-bold">INSTALL ON</span>
                    <span className="block text-xs font-black text-white tracking-wide">Android TV / Fire TV</span>
                  </div>
                </MagBtn>
              </div>

              {/* Social Icons row */}
              <div className="flex items-center gap-4 justify-center">
                {SOCIALS.map(({ href, label, icon }) => (
                  <MagBtn
                    key={label}
                    as="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="fp-icon-btn"
                  >
                    {icon}
                  </MagBtn>
                ))}
              </div>
            </div>
          </div>

          {/* Premium Bottom footer bar */}
          <div className="relative z-20 w-full pt-4 pb-6 md:pt-6 md:pb-6 px-6 md:px-12 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 mt-auto">
            {/* Left: Highly-visible, perfectly formatted Legal Links */}
            <nav className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-xs font-semibold text-white/50 tracking-wider">
              <a href="/privacy" className="hover:text-white transition-colors uppercase text-[9px] tracking-widest">Privacy Policy</a>
              <span className="text-white/20 select-none text-[8px]">•</span>
              <a href="/terms" className="hover:text-white transition-colors uppercase text-[9px] tracking-widest">Terms of Service</a>
              <span className="text-white/20 select-none text-[8px]">•</span>
              <a href="/dmca" className="hover:text-white transition-colors uppercase text-[9px] tracking-widest">DMCA Policy</a>
            </nav>

            {/* Center: Made with Love Badge (No Glassmorphism, Flat and clean!) */}
            <div className="fp-love-badge px-5 py-2 flex items-center gap-2 select-none md:absolute md:left-1/2 md:-translate-x-1/2">
              <span className="text-white/40 text-[9px] font-bold uppercase tracking-wider">Crafted with</span>
              <span className="fp-heartbeat text-sm text-[#E50914] inline-block">❤</span>
              <span className="text-white/40 text-[9px] font-bold uppercase tracking-wider">by</span>
              <span className="text-white font-black text-[10px] tracking-wider uppercase ml-0.5">Harshal</span>
            </div>

            {/* Right: Back to Top Button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="fp-top-btn px-4 py-2 flex items-center gap-2 text-[9px] font-bold uppercase tracking-wider"
              style={{ flexShrink: 0 }}
            >
              <span>Back to Top</span>
              <IconChevronUp />
            </button>
          </div>
        </footer>
      </div>
    </>
  );
}

