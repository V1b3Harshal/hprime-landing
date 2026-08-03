"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { TvIcon, UsersIcon, FilmIcon, SparklesIcon } from "lucide-react";

type DecorPosition = "top-left" | "top-right" | "bottom-right" | "bottom-left";

const positionClasses: Record<DecorPosition, string> = {
  "top-left": "top-0 left-0 -translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]",
  "top-right": "top-0 right-0 translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)]",
  "bottom-right": "right-0 bottom-0 translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]",
  "bottom-left": "bottom-0 left-0 -translate-x-[calc(50%+0.5px)] translate-y-[calc(50%+0.5px)]",
};

export function DecorIcon({ position = "top-left", className, ...props }: { position?: DecorPosition; className?: string } & React.SVGProps<SVGSVGElement>) {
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

type FeatureType = {
  title: string;
  icon: React.ReactNode;
  description: string;
  gradient: string;
  badgeStyle: string;
  decorColor: string;
};

const features: FeatureType[] = [
  {
    title: "Everything in One Place",
    icon: <TvIcon />,
    description: "Navigate a high-performance interface that indexes curated cinema metadata, reviews, cast bios, and ratings in one centralized, premium hub.",
    gradient: "bg-[radial-gradient(50%_80%_at_25%_0%,rgba(229,9,20,0.12),transparent)]",
    badgeStyle: "border-red-500/20 bg-red-500/10 text-red-400 [&_svg]:text-red-400",
    decorColor: "stroke-red-500/40 text-red-500/40",
  },
  {
    title: "Community-Powered & Open",
    icon: <UsersIcon />,
    description: "Built by cinema lovers, for cinema lovers. Join a growing community that curates, discovers, and experiences the best of global entertainment together.",
    gradient: "bg-[radial-gradient(50%_80%_at_25%_0%,rgba(6,182,212,0.12),transparent)]",
    badgeStyle: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400 [&_svg]:text-cyan-400",
    decorColor: "stroke-cyan-500/40 text-cyan-500/40",
  },
  {
    title: "Rich Cinematic Data",
    icon: <FilmIcon />,
    description: "Access detailed cast filmographies, high-resolution backdrops, 4K trailers, release platform guides, and deep plot breakdowns tailored for movie enthusiasts.",
    gradient: "bg-[radial-gradient(50%_80%_at_25%_0%,rgba(245,158,11,0.12),transparent)]",
    badgeStyle: "border-amber-500/20 bg-amber-500/10 text-amber-400 [&_svg]:text-amber-400",
    decorColor: "stroke-amber-500/40 text-amber-500/40",
  },
  {
    title: "Smart Watchlists & Recs",
    icon: <SparklesIcon />,
    description: "Organize what you want to watch next and receive intelligent suggestions powered by your personal watch history and favorite genres.",
    gradient: "bg-[radial-gradient(50%_80%_at_25%_0%,rgba(16,185,129,0.12),transparent)]",
    badgeStyle: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [&_svg]:text-emerald-400",
    decorColor: "stroke-emerald-500/40 text-emerald-500/40",
  },
];

function FeatureCard({ feature }: { feature: FeatureType }) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between gap-6 bg-zinc-950/90 px-6 pt-8 pb-6 shadow-sm border border-zinc-800/80 select-none",
        feature.gradient
      )}
    >
      {/* Extended Borders */}
      <div className="absolute -inset-y-4 -left-px w-px bg-zinc-800/60 pointer-events-none" />
      <div className="absolute -inset-y-4 -right-px w-px bg-zinc-800/60 pointer-events-none" />
      <div className="absolute -inset-x-4 -top-px h-px bg-zinc-800/60 pointer-events-none" />
      <div className="absolute -right-4 -bottom-px -left-4 h-px bg-zinc-800/60 pointer-events-none" />

      {/* Corner Decor */}
      <DecorIcon className={cn("size-3.5", feature.decorColor)} position="top-left" />

      <div
        className={cn(
          "relative z-10 flex w-fit items-center justify-center rounded-lg border p-3 transition-colors",
          "[&_svg]:size-5 [&_svg]:stroke-[1.5]",
          feature.badgeStyle
        )}
      >
        {feature.icon}
      </div>

      <div className="relative z-10 space-y-2">
        <h3 className="font-semibold text-base text-white tracking-tight">
          {feature.title}
        </h3>
        <p className="text-zinc-400 text-xs leading-relaxed">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

export const FeaturesSection = () => {
  return (
    <section id="features" className="bg-black py-8 md:py-12 lg:py-16 overflow-hidden">
      <div className="w-full max-w-[1920px] mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-8 md:mb-10 font-sans px-6 md:px-16 lg:px-[9.25rem] select-none">
          More Reasons to Join
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-6 md:px-16 lg:px-[9.25rem]">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};
