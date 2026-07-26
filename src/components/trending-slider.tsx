"use client"

import React, { useState, useEffect, useRef } from "react"
import { cn } from "../lib/utils"
import { encodeShareToken } from "../lib/obfuscation"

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

// Exact Figma Squircle superellipse SVG path definitions (smoothing: 0.6)
const SQUIRCLE_PATHS = {
    mobile: "M 94.4 0 c 8.9608 0 13.4413 0 16.8638 1.7439 a 16.0000 16.0000 0 0 1 6.9923 6.9923 c 1.7439 3.4226 1.7439 7.9030 1.7439 16.8638 L 120 142.4 c 0 8.9608 0 13.4413 -1.7439 16.8638 a 16.0000 16.0000 0 0 1 -6.9923 6.9923 c -3.4226 1.7439 -7.9030 1.7439 -16.8638 1.7439 L 25.6 168 c -8.9608 0 -13.4413 0 -16.8638 -1.7439 a 16.0000 16.0000 0 0 1 -6.9923 -6.9923 c -1.7439 -3.4226 -1.7439 -7.9030 -1.7439 -16.8638 L 0 25.6 c 0 -8.9608 0 -13.4413 1.7439 -16.8638 a 16.0000 16.0000 0 0 1 6.9923 -6.9923 c 3.4226 -1.7439 7.9030 -1.7439 16.8638 -1.7439 Z",
    tablet: "M 128 0 c 11.2011 0 16.8016 0 21.0798 2.1799 a 20.0000 20.0000 0 0 1 8.7403 8.7403 c 2.1799 4.2782 2.1799 9.8788 2.1799 21.0798 L 160 192 c 0 11.2011 0 16.8016 -2.1799 21.0798 a 20.0000 20.0000 0 0 1 -8.7403 8.7403 c -4.2782 2.1799 -9.8788 2.1799 -21.0798 2.1799 L 32 224 c -11.2011 0 -16.8016 0 -21.0798 -2.1799 a 20.0000 20.0000 0 0 1 -8.7403 -8.7403 c -2.1799 -4.2782 -2.1799 -9.8788 -2.1799 -21.0798 L 0 32 c 0 -11.2011 0 -16.8016 2.1799 -21.0798 a 20.0000 20.0000 0 0 1 8.7403 -8.7403 c 4.2782 -2.1799 9.8788 -2.1799 21.0798 -2.1799 Z",
    desktop: "M 158.4 0 c 14.5614 0 21.8420 0 27.4038 2.8338 a 26.0000 26.0000 0 0 1 11.3624 11.3624 c 2.8338 5.5617 2.8338 12.8424 2.8338 27.4038 L 200 238.4 c 0 14.5614 0 21.8420 -2.8338 27.4038 a 26.0000 26.0000 0 0 1 -11.3624 11.3624 c -5.5617 2.8338 -12.8424 2.8338 -27.4038 2.8338 L 41.6 280 c -14.5614 0 -21.8420 0 -27.4038 -2.8338 a 26.0000 26.0000 0 0 1 -11.3624 -11.3624 c -2.8338 -5.5617 -2.8338 -12.8424 -2.8338 -27.4038 L 0 41.6 c 0 -14.5614 0 -21.8420 2.8338 -27.4038 a 26.0000 26.0000 0 0 1 11.3624 -11.3624 c 5.5617 -2.8338 12.8424 -2.8338 27.4038 -2.8338 Z",
}

const MovieCard = ({ item, index, imgPath, title, displayRank }: {
    item: SliderItem
    index: number
    imgPath?: string
    title?: string
    displayRank: number
}) => {
    const posterUrl = imgPath ? `https://image.tmdb.org/t/p/w342${imgPath}` : ''
    const mediaType = item.media_type || (item.title ? "movie" : "tv")

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // Block if user was drag-scrolling
        const target = e.currentTarget as HTMLElement
        if (target.dataset.wasDragging === "true") {
            e.preventDefault()
            return
        }
        if (item.id) {
            e.preventDefault()
            document.cookie = "hprime_mode=app; path=/; max-age=31536000; SameSite=Lax; Secure"
            const token = encodeShareToken(Number(item.id), mediaType)
            try {
                sessionStorage.setItem(
                    "hprime_open_media",
                    JSON.stringify({ id: String(item.id), type: mediaType })
                )
            } catch {}
            window.location.href = `/?s=${token}`
        }
    }

    const token = encodeShareToken(Number(item.id), mediaType)

    return (
        <a
            href={`/?s=${token}`}
            onClick={handleClick}
            className="relative block w-full h-full group select-none overflow-visible font-sans"
            style={{
                transition: "transform 0.2s ease-in-out",
                cursor: "pointer",
            }}
        >
            {/* Movie Poster Thumbnail with fluid SVG Figma Squircle clipping */}
            <div className="relative z-10 w-full h-full font-sans">
                {/* Mobile SVG Card (0 0 120 168) */}
                <svg viewBox="0 0 120 168" className="block md:hidden w-full h-full select-none pointer-events-none">
                    <defs>
                        <clipPath id={`clip-mobile-${displayRank}`}>
                            <path d={SQUIRCLE_PATHS.mobile} />
                        </clipPath>
                    </defs>
                    <rect width="120" height="168" fill="#18181b" clipPath={`url(#clip-mobile-${displayRank})`} />
                    {posterUrl && (
                        <image
                            href={posterUrl}
                            width="120"
                            height="168"
                            preserveAspectRatio="xMidYMid slice"
                            clipPath={`url(#clip-mobile-${displayRank})`}
                            className="w-full h-full select-none pointer-events-none"
                        />
                    )}
                    <path
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.15)"
                        strokeWidth="3"
                        d={SQUIRCLE_PATHS.mobile}
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>

                {/* Tablet SVG Card (0 0 160 224) */}
                <svg viewBox="0 0 160 224" className="hidden md:block lg:hidden w-full h-full select-none pointer-events-none">
                    <defs>
                        <clipPath id={`clip-tablet-${displayRank}`}>
                            <path d={SQUIRCLE_PATHS.tablet} />
                        </clipPath>
                    </defs>
                    <rect width="160" height="224" fill="#18181b" clipPath={`url(#clip-tablet-${displayRank})`} />
                    {posterUrl && (
                        <image
                            href={posterUrl}
                            width="160"
                            height="224"
                            preserveAspectRatio="xMidYMid slice"
                            clipPath={`url(#clip-tablet-${displayRank})`}
                            className="w-full h-full select-none pointer-events-none"
                        />
                    )}
                    <path
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.15)"
                        strokeWidth="3"
                        d={SQUIRCLE_PATHS.tablet}
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>

                {/* Desktop SVG Card (0 0 200 280) */}
                <svg viewBox="0 0 200 280" className="hidden lg:block w-full h-full select-none pointer-events-none">
                    <defs>
                        <clipPath id={`clip-desktop-${displayRank}`}>
                            <path d={SQUIRCLE_PATHS.desktop} />
                        </clipPath>
                    </defs>
                    <rect width="200" height="280" fill="#18181b" clipPath={`url(#clip-desktop-${displayRank})`} />
                    {posterUrl && (
                        <image
                            href={posterUrl}
                            width="200"
                            height="280"
                            preserveAspectRatio="xMidYMid slice"
                            clipPath={`url(#clip-desktop-${displayRank})`}
                            className="w-full h-full select-none pointer-events-none"
                        />
                    )}
                    <path
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.15)"
                        strokeWidth="3"
                        d={SQUIRCLE_PATHS.desktop}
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
                            fontFamily: '"HPrime Sans", "Helvetica Neue", "Segoe UI", Roboto, Ubuntu, sans-serif',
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
    const isDragging = useRef(false)
    const startX = useRef(0)
    const scrollLeftStart = useRef(0)

    const checkScroll = () => {
        const el = containerRef.current
        if (!el) return
        setIsBeginning(el.scrollLeft <= 16)
        setIsEnd(el.scrollWidth - el.clientWidth - el.scrollLeft <= 16)
    }

    useEffect(() => {
        const el = containerRef.current
        if (!el) return
        el.addEventListener("scroll", checkScroll, { passive: true })
        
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
        const scrollAmount = Math.max(300, el.clientWidth * 0.7)
        el.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth"
        })
    }

    // Mouse Drag-to-Scroll Logic for Desktop
    const handleMouseDown = (e: React.MouseEvent) => {
        const el = containerRef.current
        if (!el) return
        isDragging.current = true
        startX.current = e.pageX - el.offsetLeft
        scrollLeftStart.current = el.scrollLeft
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current) return
        const el = containerRef.current
        if (!el) return
        e.preventDefault()
        const x = e.pageX - el.offsetLeft
        const walk = (x - startX.current) * 1.5
        el.scrollLeft = scrollLeftStart.current - walk
    }

    const handleMouseUpOrLeave = () => {
        isDragging.current = false
    }

    return (
        <div className="relative group/slider w-full font-sans max-w-[1920px] mx-auto">
            {/* Custom Styles for Responsive Edge Fades */}
            <style dangerouslySetInnerHTML={{ __html: `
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

            {/* Viewport container: aligned exactly with the page layout margins */}
            <div className="mx-auto w-full relative max-w-[calc(100%-3rem)] md:max-w-[calc(100%-8rem)] lg:max-w-[calc(100%-18.5rem)] overflow-hidden">
                {/* Native Snap Horizontal Scroll List with Mouse Dragging */}
                <div
                    ref={containerRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUpOrLeave}
                    onMouseLeave={handleMouseUpOrLeave}
                    className={cn(
                        "swiper-mask w-full flex overflow-x-auto pb-3 md:pb-6 scroll-smooth snap-x snap-mandatory scrollbar-none [transform:translateZ(0)] pl-[0.75rem] md:pl-[1.0rem] lg:pl-[1.25rem] pr-[1.75rem] md:pr-[2.25rem] lg:pr-[2.5rem] scroll-pl-[0.75rem] md:scroll-pl-[1.0rem] lg:scroll-pl-[1.25rem] gap-[1.25rem] md:gap-[1.5rem] lg:gap-[1.75rem] select-none cursor-grab active:cursor-grabbing",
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

                {/* Left Navigation Button */}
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
                        onClick={(e) => {
                            e.preventDefault()
                            scroll("left")
                        }}
                        className="flex w-[1.25rem] md:w-[1.5rem] h-[6.5rem] md:h-[7.5rem] max-h-full rounded-[0.35rem] md:rounded-[0.5rem] bg-zinc-900/90 hover:bg-zinc-800 text-white/70 hover:text-white items-center justify-center transition-all pointer-events-auto cursor-pointer border-none shadow-lg z-40"
                        aria-label="Previous"
                    >
                        <svg height="18" width="18" className="md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="m8.414 12 7.293 7.293-1.414 1.414-8-8a1 1 0 0 1 0-1.414l8-8 1.414 1.414z" fill="currentColor" fillRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {/* Right Navigation Button */}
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
                        onClick={(e) => {
                            e.preventDefault()
                            scroll("right")
                        }}
                        className="flex w-[1.25rem] md:w-[1.5rem] h-[6.5rem] md:h-[7.5rem] max-h-full rounded-[0.35rem] md:rounded-[0.5rem] bg-zinc-900/90 hover:bg-zinc-800 text-white/70 hover:text-white items-center justify-center transition-all pointer-events-auto cursor-pointer border-none shadow-lg z-40"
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
