"use client"

import React, { useState, useEffect, useRef } from "react"
import { cn } from "../lib/utils"

interface SliderItem {
    id: string | number;
    media_type?: string;
    posterPath?: string;
    poster_path?: string;
    backdropPath?: string;
    backdrop_path?: string;
    title?: string;
    name?: string;
    [key: string]: unknown;
}

const MovieCard = ({ item, index, imgPath, title, displayRank }: {
    item: SliderItem
    index: number
    imgPath?: string
    title?: string
    displayRank: number
}) => {
    return (
        <a
            href="https://app.hprime.xyz/"
            className="relative block w-full h-full group select-none overflow-visible font-sans"
            style={{
                transition: "transform 0.2s ease-in-out",
                cursor: "pointer",
            }}
        >
            {/* Movie Poster Thumbnail with fluid inline SVG squaricle clipping */}
            <div className="relative z-10 w-full h-full bg-zinc-950 font-sans">
                {/* Mobile SVG Image with Squircle Clip */}
                <svg viewBox="0 0 120 168" className="block md:hidden w-full h-full select-none pointer-events-none">
                    <defs>
                        <clipPath id={`clip-mobile-${displayRank}`}>
                            <path d="M 90.4 0 c 12.77 0 19.15 0 23.51 3.43 a 16 16 0 0 1 2.66 2.66 c 3.43 4.36 3.43 10.74 3.43 23.51 L 120 138.4 c 0 12.77 0 19.15 -3.43 23.51 a 16 16 0 0 1 -2.66 2.66 c -4.36 3.43 -10.74 3.43 -23.51 3.43 L 29.6 168 c -12.77 0 -19.15 0 -23.51 -3.43 a 16 16 0 0 1 -2.66 -2.66 c -3.43 -4.36 -3.43 -10.74 -3.43 -23.51 L 0 29.6 c 0 -12.77 0 -19.15 3.43 -23.51 a 16 16 0 0 1 2.66 -2.66 c 4.36 -3.43 10.74 -3.43 23.51 -3.43 Z" />
                        </clipPath>
                    </defs>
                    <image
                        href={`https://image.tmdb.org/t/p/w342${imgPath || ''}`}
                        width="120"
                        height="168"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath={`url(#clip-mobile-${displayRank})`}
                        className="w-full h-full select-none pointer-events-none"
                    />
                    <path
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.08)"
                        strokeWidth="4" 
                        d="M 90.4 0 c 12.77 0 19.15 0 23.51 3.43 a 16 16 0 0 1 2.66 2.66 c 3.43 4.36 3.43 10.74 3.43 23.51 L 120 138.4 c 0 12.77 0 19.15 -3.43 23.51 a 16 16 0 0 1 -2.66 2.66 c -4.36 3.43 -10.74 3.43 -23.51 3.43 L 29.6 168 c -12.77 0 -19.15 0 -23.51 -3.43 a 16 16 0 0 1 -2.66 -2.66 c -3.43 -4.36 -3.43 -10.74 -3.43 -23.51 L 0 29.6 c 0 -12.77 0 -19.15 3.43 -23.51 a 16 16 0 0 1 2.66 -2.66 c 4.36 -3.43 10.74 -3.43 23.51 -3.43 Z"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>

                {/* Tablet SVG Image with Squircle Clip */}
                <svg viewBox="0 0 160 224" className="hidden md:block lg:hidden w-full h-full select-none pointer-events-none">
                    <defs>
                        <clipPath id={`clip-tablet-${displayRank}`}>
                            <path d="M 123 0 c 15.96 0 23.94 0 29.38 4.29 a 20 20 0 0 1 3.32 3.32 c 4.29 5.45 4.29 13.42 4.29 29.38 L 160 187 c 0 15.96 0 23.94 -4.29 29.38 a 20 20 0 0 1 -3.32 3.32 c -5.45 4.29 -13.42 4.29 -29.38 4.29 L 37 224 c -15.96 0 -23.94 0 -29.38 -4.29 a 20 20 0 0 1 -3.32 -3.32 c -4.29 -5.45 -4.29 -13.42 -4.29 -29.38 L 0 37 c 0 -15.96 0 -23.94 4.29 -29.38 a 20 20 0 0 1 3.32 -3.32 c 5.45 -4.29 13.42 -4.29 29.38 -4.29 Z" />
                        </clipPath>
                    </defs>
                    <image
                        href={`https://image.tmdb.org/t/p/w342${imgPath || ''}`}
                        width="160"
                        height="224"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath={`url(#clip-tablet-${displayRank})`}
                        className="w-full h-full select-none pointer-events-none"
                    />
                    <path
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.08)"
                        strokeWidth="4" 
                        d="M 123 0 c 15.96 0 23.94 0 29.38 4.29 a 20 20 0 0 1 3.32 3.32 c 4.29 5.45 4.29 13.42 4.29 29.38 L 160 187 c 0 15.96 0 23.94 -4.29 29.38 a 20 20 0 0 1 -3.32 3.32 c -5.45 4.29 -13.42 4.29 -29.38 4.29 L 37 224 c -15.96 0 -23.94 0 -29.38 -4.29 a 20 20 0 0 1 -3.32 -3.32 c -4.29 -5.45 -4.29 -13.42 -4.29 -29.38 L 0 37 c 0 -15.96 0 -23.94 4.29 -29.38 a 20 20 0 0 1 3.32 -3.32 c 5.45 -4.29 13.42 -4.29 29.38 -4.29 Z"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>

                {/* Desktop SVG Image with Squircle Clip */}
                <svg viewBox="0 0 200 280" className="hidden lg:block w-full h-full select-none pointer-events-none">
                    <defs>
                        <clipPath id={`clip-desktop-${displayRank}`}>
                            <path d="M 151.9 0 c 20.74 0 31.12 0 38.2 5.58 a 26 26 0 0 1 4.32 4.32 c 5.58 7.08 5.58 17.45 5.58 38.2 L 200 231.9 c 0 20.74 0 31.12 -5.58 38.2 a 26 26 0 0 1 -4.32 4.32 c -7.08 5.58 -17.45 5.58 -38.2 5.58 L 48.1 280 c -20.74 0 -31.12 0 -38.2 -5.58 a 26 26 0 0 1 -4.32 -4.32 c -5.58 -7.08 -5.58 -17.45 -5.58 -38.2 L 0 48.1 c 0 -20.74 0 -31.12 5.58 -38.2 a 26 26 0 0 1 4.32 -4.32 c 7.08 -5.58 17.45 -5.58 38.2 -5.58 Z" />
                        </clipPath>
                    </defs>
                    <image
                        href={`https://image.tmdb.org/t/p/w342${imgPath || ''}`}
                        width="200"
                        height="280"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath={`url(#clip-desktop-${displayRank})`}
                        className="w-full h-full select-none pointer-events-none"
                    />
                    <path
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.08)"
                        strokeWidth="4" 
                        d="M 151.9 0 c 20.74 0 31.12 0 38.2 5.58 a 26 26 0 0 1 4.32 4.32 c 5.58 7.08 5.58 17.45 5.58 38.2 L 200 231.9 c 0 20.74 0 31.12 -5.58 38.2 a 26 26 0 0 1 -4.32 4.32 c -7.08 5.58 -17.45 5.58 -38.2 5.58 L 48.1 280 c -20.74 0 -31.12 0 -38.2 -5.58 a 26 26 0 0 1 -4.32 -4.32 c -5.58 -7.08 -5.58 -17.45 -5.58 -38.2 L 0 48.1 c 0 -20.74 0 -31.12 5.58 -38.2 a 26 26 0 0 1 4.32 -4.32 c 7.08 -5.58 17.45 -5.58 38.2 -5.58 Z"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>

            {/* Giant Rank Number Overlay */}
            <span
                className="absolute z-25 bottom-0 left-[-0.75rem] md:left-[-1.1rem] lg:left-[-1.5rem] font-sans text-[4.5rem] md:text-[5.5rem] lg:text-[7rem]"
            >
                <span className="relative" style={{ boxSizing: "border-box" }}>
                    <span
                        className="sr-only"
                        style={{
                            boxSizing: "border-box",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            clip: "rect(0px, 0px, 0px, 0px)",
                            clipPath: "inset(50%)",
                            height: "1px",
                            position: "absolute",
                            width: "1px",
                        }}
                    >
                        {displayRank}
                    </span>
                    <span
                        aria-hidden="true"
                        style={{
                            boxSizing: "border-box",
                            WebkitTextStroke: "0.0625rem rgb(255, 255, 255)",
                            lineHeight: 1,
                            display: "inline-block",
                            height: "1em",
                            position: "relative",
                            fontWeight: 700,
                            color: "rgb(0, 0, 0)",
                            textShadow: "rgba(0, 0, 0, 0.5) 0px 0px 1.5rem",
                            fontFamily: '"Netflix Sans", "Helvetica Neue", "Segoe UI", Roboto, Ubuntu, sans-serif',
                        }}
                    >
                        {displayRank}
                    </span>
                </span>
            </span>
        </a>
    )
}

interface TrendingSliderProps {
    items: SliderItem[]
}

export function TrendingSlider({ items }: TrendingSliderProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [isBeginning, setIsBeginning] = useState(true)
    const [isEnd, setIsEnd] = useState(false)

    const checkScroll = () => {
        const el = containerRef.current
        if (!el) return
        setIsBeginning(el.scrollLeft <= 8)
        setIsEnd(el.scrollWidth - el.clientWidth - el.scrollLeft <= 8)
    }

    useEffect(() => {
        const el = containerRef.current
        if (!el) return
        el.addEventListener("scroll", checkScroll, { passive: true })
        
        // Initial check after paint
        setTimeout(checkScroll, 150)

        window.addEventListener("resize", checkScroll)

        return () => {
            el.removeEventListener("scroll", checkScroll)
            window.removeEventListener("resize", checkScroll)
        }
    }, [items])

    const scroll = (direction: "left" | "right") => {
        const el = containerRef.current
        if (!el) return
        const scrollAmount = el.clientWidth * 0.75
        el.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth"
        })
    }

    return (
        <div className="relative group/slider w-full font-sans max-w-[1920px] mx-auto">
            {/* Custom Styles for Responsive Squircles & Edge Fades */}
            <style dangerouslySetInnerHTML={{ __html: `
                .squircle-clip {
                    clip-path: url(#card-squircle-clip-mobile) !important;
                    -webkit-clip-path: url(#card-squircle-clip-mobile) !important;
                }
                @media (min-width: 768px) {
                    .squircle-clip {
                        clip-path: url(#card-squircle-clip-tablet) !important;
                        -webkit-clip-path: url(#card-squircle-clip-tablet) !important;
                    }
                }
                @media (min-width: 1024px) {
                    .squircle-clip {
                        clip-path: url(#card-squircle-clip-desktop) !important;
                        -webkit-clip-path: url(#card-squircle-clip-desktop) !important;
                    }
                }
                .swiper-mask {
                    --left-mask: rgba(0, 0, 0, 0) 0px, rgba(0, 0, 0, 0) 1.0rem, rgba(0, 0, 0, 1) 2.5rem;
                    --right-mask: rgba(0, 0, 0, 1) calc(100% - 2.5rem), rgba(0, 0, 0, 0) calc(100% - 1.0rem), rgba(0, 0, 0, 0) 100%;
                    -webkit-mask-image: linear-gradient(to right, var(--left-mask), var(--right-mask));
                    mask-image: linear-gradient(to right, var(--left-mask), var(--right-mask));
                }
                .swiper-mask.is-beginning {
                    --left-mask: rgba(0, 0, 0, 1) 0px;
                }
                .swiper-mask.is-end {
                    --right-mask: rgba(0, 0, 0, 1) 100%;
                }
                @media (min-width: 768px) {
                    .swiper-mask {
                        --left-mask: rgba(0, 0, 0, 0) 0px, rgba(0, 0, 0, 0) 1.5rem, rgba(0, 0, 0, 1) 3.6rem;
                        --right-mask: rgba(0, 0, 0, 1) calc(100% - 3.6rem), rgba(0, 0, 0, 0) calc(100% - 1.5rem), rgba(0, 0, 0, 0) 100%;
                    }
                }
                @media (min-width: 1024px) {
                    .swiper-mask {
                        --left-mask: rgba(0, 0, 0, 0) 0px, rgba(0, 0, 0, 0) 1.75rem, rgba(0, 0, 0, 1) 4.5rem;
                        --right-mask: rgba(0, 0, 0, 1) calc(100% - 4.5rem), rgba(0, 0, 0, 0) calc(100% - 1.75rem), rgba(0, 0, 0, 0) 100%;
                    }
                }
            `}} />

            {/* SVG Defs for Static Squaricle clipping - rendered once for all cards */}
            <svg width="0" height="0" className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
                <defs>
                    <clipPath id="card-squircle-clip-mobile" clipPathUnits="userSpaceOnUse">
                        <path d="M 90.4 0 c 12.77 0 19.15 0 23.51 3.43 a 16 16 0 0 1 2.66 2.66 c 3.43 4.36 3.43 10.74 3.43 23.51 L 120 138.4 c 0 12.77 0 19.15 -3.43 23.51 a 16 16 0 0 1 -2.66 2.66 c -4.36 3.43 -10.74 3.43 -23.51 3.43 L 29.6 168 c -12.77 0 -19.15 0 -23.51 -3.43 a 16 16 0 0 1 -2.66 -2.66 c -3.43 -4.36 -3.43 -10.74 -3.43 -23.51 L 0 29.6 c 0 -12.77 0 -19.15 3.43 -23.51 a 16 16 0 0 1 2.66 -2.66 c 4.36 -3.43 10.74 -3.43 23.51 -3.43 Z" />
                    </clipPath>
                    <clipPath id="card-squircle-clip-tablet" clipPathUnits="userSpaceOnUse">
                        <path d="M 123 0 c 15.96 0 23.94 0 29.38 4.29 a 20 20 0 0 1 3.32 3.32 c 4.29 5.45 4.29 13.42 4.29 29.38 L 160 187 c 0 15.96 0 23.94 -4.29 29.38 a 20 20 0 0 1 -3.32 3.32 c -5.45 4.29 -13.42 4.29 -29.38 4.29 L 37 224 c -15.96 0 -23.94 0 -29.38 -4.29 a 20 20 0 0 1 -3.32 -3.32 c -4.29 -5.45 -4.29 -13.42 -4.29 -29.38 L 0 37 c 0 -15.96 0 -23.94 4.29 -29.38 a 20 20 0 0 1 3.32 -3.32 c 5.45 -4.29 13.42 -4.29 29.38 -4.29 Z" />
                    </clipPath>
                    <clipPath id="card-squircle-clip-desktop" clipPathUnits="userSpaceOnUse">
                        <path d="M 151.9 0 c 20.74 0 31.12 0 38.2 5.58 a 26 26 0 0 1 4.32 4.32 c 5.58 7.08 5.58 17.45 5.58 38.2 L 200 231.9 c 0 20.74 0 31.12 -5.58 38.2 a 26 26 0 0 1 -4.32 4.32 c -7.08 5.58 -17.45 5.58 -38.2 5.58 L 48.1 280 c -20.74 0 -31.12 0 -38.2 -5.58 a 26 26 0 0 1 -4.32 -4.32 c -5.58 -7.08 -5.58 -17.45 -5.58 -38.2 L 0 48.1 c 0 -20.74 0 -31.12 5.58 -38.2 a 26 26 0 0 1 4.32 -4.32 c 7.08 -5.58 17.45 -5.58 38.2 -5.58 Z" />
                    </clipPath>
                </defs>
            </svg>

            {/* Viewport container: aligned exactly with the page layout margins */}
            <div className="mx-auto w-full relative max-w-[calc(100%-3rem)] md:max-w-[calc(100%-8rem)] lg:max-w-[calc(100%-18.5rem)] overflow-hidden">
                {/* Native Snap Horizontal Scroll List */}
                <div
                    ref={containerRef}
                    className={cn(
                        "swiper-mask w-full flex overflow-x-auto pb-3 md:pb-6 scroll-smooth snap-x snap-mandatory scrollbar-none [transform:translateZ(0)] pl-[0.75rem] md:pl-[1.0rem] lg:pl-[1.25rem] pr-[1.75rem] md:pr-[2.25rem] lg:pr-[2.5rem] scroll-pl-[0.75rem] md:scroll-pl-[1.0rem] lg:scroll-pl-[1.25rem] gap-[1.25rem] md:gap-[1.5rem] lg:gap-[1.75rem]",
                        isBeginning && "is-beginning",
                        isEnd && "is-end"
                    )}
                >
                    {items.map((item, index) => {
                        const imgPath = item.posterPath || item.poster_path
                        const title = item.title || item.name
                        const displayRank = index + 1

                        return (
                            <div
                                key={item.id}
                                className="flex-shrink-0 w-[calc((100%-2.5rem)/3)] max-w-[7rem] md:w-[calc((100%-6.0rem)/5)] md:max-w-[8.75rem] lg:w-[calc((100%-10.5rem)/7)] lg:max-w-[11.25rem] h-auto aspect-[2/3] snap-start relative overflow-visible font-sans py-2"
                            >
                                <MovieCard
                                    item={item}
                                    index={index}
                                    imgPath={imgPath}
                                    title={title}
                                    displayRank={displayRank}
                                />
                            </div>
                        )
                    })}
                </div>

                {/* Left Navigation Button & Mask Overlay */}
                <div 
                    className={cn(
                        "absolute z-30",
                        "top-4 bottom-[0.75rem] md:top-5 md:bottom-[1.25rem]",
                        "left-0",
                        "w-[1.75rem] md:w-[2.25rem] lg:w-[2.5rem]",
                        "bg-transparent",
                        "flex items-center justify-start pl-1 md:pl-2",
                        "transition-opacity duration-300 ease-in-out pointer-events-none",
                        isBeginning ? "opacity-0" : "opacity-100"
                    )}
                >
                    <button
                        onClick={() => scroll("left")}
                        className="flex w-[1.25rem] md:w-[1.5rem] h-[6.5rem] md:h-[7.5rem] max-h-full rounded-[0.35rem] md:rounded-[0.5rem] bg-zinc-900/90 hover:bg-zinc-800 text-white/70 hover:text-white items-center justify-center transition-all pointer-events-auto cursor-pointer border-none"
                        disabled={isBeginning}
                        aria-label="Previous"
                    >
                        <svg height="18" width="18" className="md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="m8.414 12 7.293 7.293-1.414 1.414-8-8a1 1 0 0 1 0-1.414l8-8 1.414 1.414z" fill="currentColor" fillRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {/* Right Navigation Button & Mask Overlay */}
                <div 
                    className={cn(
                        "absolute z-30",
                        "top-4 bottom-[0.75rem] md:top-5 md:bottom-[1.25rem]",
                        "right-0",
                        "w-[1.75rem] md:w-[2.25rem] lg:w-[2.5rem]",
                        "bg-transparent",
                        "flex items-center justify-end pr-1 md:pr-2",
                        "transition-opacity duration-300 ease-in-out pointer-events-none",
                        isEnd ? "opacity-0" : "opacity-100"
                    )}
                >
                    <button
                        onClick={() => scroll("right")}
                        className="flex w-[1.25rem] md:w-[1.5rem] h-[6.5rem] md:h-[7.5rem] max-h-full rounded-[0.35rem] md:rounded-[0.5rem] bg-zinc-900/90 hover:bg-zinc-800 text-white/70 hover:text-white items-center justify-center transition-all pointer-events-auto cursor-pointer border-none"
                        disabled={isEnd}
                        aria-label="Next"
                    >
                        <svg height="18" width="18" className="md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="m15.586 12-7.293 7.293 1.414 1.414 8-8a1 1 0 0 0 0-1.414l-8-8-1.414 1.414z" fill="currentColor" fillRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
