import React from "react"
import { cn } from "@/lib/utils"

type Testimonial = {
  id: string
  quote: string
  name: string
  handle: string
  role: string
  avatar: string
  gradient: string
  avatarBorder: string
}

// ROW 1: Interleaved Indian & Global Gen-Z users
const TESTIMONIALS_ROW_1: Testimonial[] = [
  {
    id: "ind-1",
    quote: "bhai 3 baje raat ko kya dekhein waala drama khatam finally 😭💀",
    name: "Tanmay",
    handle: "@tanmayy_",
    role: "mumbai • 3am cinema",
    avatar: "/avatars/ind_1.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(229,9,20,0.07),transparent)]",
    avatarBorder: "border-red-500/40",
  },
  {
    id: "glo-1",
    quote: "Me & my bf spent 2 hours picking a film then fell asleep watching 5 mins... HPrime saved us fr 😭",
    name: "Sammy",
    handle: "@sammyyy_",
    role: "london • letterboxd addict",
    avatar: "/avatars/glo_1.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(6,182,212,0.07),transparent)]",
    avatarBorder: "border-cyan-500/40",
  },
  {
    id: "ind-2",
    quote: "Netflix, HBO, Disney, Apple TV sabka trending catalogue ek jagah? mera screen time 14 ghante 💀🔥",
    name: "Divya",
    handle: "@divya_21",
    role: "delhi • binge queen",
    avatar: "/avatars/ind_2.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(245,158,11,0.07),transparent)]",
    avatarBorder: "border-amber-500/40",
  },
  {
    id: "glo-2",
    quote: "Found that 90s anime my friend swore was a fever dream... 10/10 🗿🔥",
    name: "Kenji",
    handle: "@kenji_m",
    role: "tokyo • anime & film nerd",
    avatar: "/avatars/glo_2.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(99,102,241,0.07),transparent)]",
    avatarBorder: "border-indigo-500/40",
  },
  {
    id: "ind-3",
    quote: "bhai click karte hi sab details & trailer saamne... no cap, smooth AF 🔥",
    name: "Dev",
    handle: "@dev_takes",
    role: "bengaluru • film bro",
    avatar: "/avatars/ind_3.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(16,185,129,0.07),transparent)]",
    avatarBorder: "border-emerald-500/40",
  },
  {
    id: "glo-3",
    quote: "My watchlist is officially longer than my future at this point 💀🎬",
    name: "Zack",
    handle: "@zack_filmz",
    role: "milan • movie night host",
    avatar: "/avatars/glo_3.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(244,63,94,0.07),transparent)]",
    avatarBorder: "border-rose-500/40",
  },
]

// ROW 2: Interleaved Indian & Global Gen-Z users
const TESTIMONIALS_ROW_2: Testimonial[] = [
  {
    id: "ind-4",
    quote: "mum: padhai kaisi chal rahi hai? me: HPrime pe trending #1 show khatam kar liya 🫡✨",
    name: "Srishti",
    handle: "@srishti_v",
    role: "pune • serial binger",
    avatar: "/avatars/ind_4.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(168,85,247,0.07),transparent)]",
    avatarBorder: "border-purple-500/40",
  },
  {
    id: "glo-4",
    quote: "Opened app for 5 mins while eating, pizza got ice cold while I binged 4 episodes 💀",
    name: "Toby",
    handle: "@toby_mov",
    role: "dublin • cold pizza fan",
    avatar: "/avatars/glo_4.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(14,165,233,0.07),transparent)]",
    avatarBorder: "border-sky-500/40",
  },
  {
    id: "ind-5",
    quote: "my brain cells at 2 am: 'just one more episode' 😭 (it was 6 episodes)",
    name: "Kabir",
    handle: "@kabir__",
    role: "hyderabad • 2 am club",
    avatar: "/avatars/ind_5.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(249,115,22,0.07),transparent)]",
    avatarBorder: "border-orange-500/40",
  },
  {
    id: "glo-5",
    quote: "my main personality trait is now recommending random cinema to people who didn't ask 😭🤫",
    name: "Alexa",
    handle: "@alexa_b",
    role: "berlin • unsolicited recs",
    avatar: "/avatars/glo_5.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(20,184,166,0.07),transparent)]",
    avatarBorder: "border-teal-500/40",
  },
  {
    id: "ind-6",
    quote: "no more switching between 5 different OTT apps just to check what's trending 😭🙏 peak laziness approved",
    name: "Simran",
    handle: "@simran_t",
    role: "kolkata • movie addict",
    avatar: "/avatars/ind_6.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(59,130,246,0.07),transparent)]",
    avatarBorder: "border-blue-500/40",
  },
  {
    id: "glo-6",
    quote: "opened this during a boring lecture & now I'm 3 seasons deep 😭💀",
    name: "Chloe",
    handle: "@chloe_dubois",
    role: "paris • lecture watcher",
    avatar: "/avatars/glo_6.jpg",
    gradient: "bg-[radial-gradient(60%_90%_at_15%_0%,rgba(239,68,68,0.07),transparent)]",
    avatarBorder: "border-red-500/40",
  },
]

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div
      className={cn(
        "bg-zinc-900/80 border-none rounded-none p-4 md:p-5 flex flex-col justify-between gap-4 h-full select-none shadow-md relative overflow-hidden",
        t.gradient
      )}
    >
      <p className="text-sm md:text-[15px] text-zinc-100 font-medium leading-relaxed m-0 tracking-tight relative z-10">
        "{t.quote}"
      </p>
      <div className="flex items-center gap-3 relative z-10">
        <img
          src={t.avatar}
          alt={t.name}
          width={36}
          height={36}
          className={cn("w-9 h-9 rounded-full object-cover shrink-0 border", t.avatarBorder)}
          loading="lazy"
          decoding="async"
        />
        <div className="flex flex-col min-w-0">
          <span className="text-xs font-semibold text-white leading-snug truncate">{t.name}</span>
          <span className="text-[11px] text-zinc-400 font-normal leading-snug truncate">
            {t.handle} • {t.role}
          </span>
        </div>
      </div>
    </div>
  )
}

function MarqueeRow({
  items,
  direction = "left",
}: {
  items: Testimonial[]
  direction?: "left" | "right"
}) {
  const animationClass = direction === "right" ? "marquee-track-right" : "marquee-track-left"

  return (
    <div className="overflow-hidden w-full">
      <div className={`flex w-max will-change-transform [transform:translateZ(0)] ${animationClass}`}>
        {/* Set 1 */}
        <div className="flex shrink-0">
          {items.map((t) => (
            <div key={t.id} className="shrink-0 w-[270px] sm:w-[300px] md:w-[350px] pr-3.5 md:pr-4">
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
        {/* Set 2 (Exact Duplicate for Pixel-Perfect Seamless Loop) */}
        <div className="flex shrink-0" aria-hidden="true">
          {items.map((t) => (
            <div key={`dup-${t.id}`} className="shrink-0 w-[270px] sm:w-[300px] md:w-[350px] pr-3.5 md:pr-4">
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="w-full relative z-40 bg-transparent py-4 md:py-8 overflow-hidden select-none">
      <style>{`
        @keyframes marquee-seamless {
          0%   { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        /* Mobile speed (narrow viewports): 60s for a calm, readable glide */
        .marquee-track-left {
          animation: marquee-seamless 60s linear infinite normal;
        }
        .marquee-track-right {
          animation: marquee-seamless 60s linear infinite reverse;
        }

        /* Tablet & Desktop (wider viewports): 45s so items travel comfortably across wide screens */
        @media (min-width: 768px) {
          .marquee-track-left {
            animation-duration: 45s;
          }
          .marquee-track-right {
            animation-duration: 45s;
          }
        }

        .testimonials-fade-wrapper {
          position: relative;
        }

        .testimonials-fade-wrapper::before,
        .testimonials-fade-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 3rem;
          z-index: 2;
          pointer-events: none;
        }

        @media (min-width: 768px) {
          .testimonials-fade-wrapper::before,
          .testimonials-fade-wrapper::after {
            width: 5rem;
          }
        }

        .testimonials-fade-wrapper::before {
          left: 0;
          background: linear-gradient(to right, #000 0%, transparent 100%);
        }

        .testimonials-fade-wrapper::after {
          right: 0;
          background: linear-gradient(to left, #000 0%, transparent 100%);
        }
      `}</style>

      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-16 lg:px-[9.25rem]">
        <div className="testimonials-fade-wrapper flex flex-col gap-3.5">
          <MarqueeRow items={TESTIMONIALS_ROW_1} direction="left" />
          <MarqueeRow items={TESTIMONIALS_ROW_2} direction="right" />
        </div>
      </div>
    </section>
  )
}
