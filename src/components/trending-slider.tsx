"use client"

import React, { useState, useEffect, useRef, useMemo } from "react"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "../lib/utils"
import { useSquircle } from "@/lib/squircle"

const MovieCard = ({ item, index, imgPath, title, displayRank, isDoubleDigit }: {
    item: SliderItem
    index: number
    imgPath?: string
    title?: string
    displayRank: number
    isDoubleDigit: boolean
}) => {
    const [radius, setRadius] = useState(16)
    useEffect(() => {
        const handleResize = () => {
            setRadius(window.innerWidth < 768 ? 8 : 16)
        }
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const posterRef = useSquircle<HTMLDivElement>({
        radius,
        smoothing: 0.6,
        border: { width: 1, color: "rgba(255, 255, 255, 0.05)" }
    })

    return (
        <a
            href="https://app.hprime.xyz/"
            className="relative block w-full aspect-[5/7] group select-none overflow-visible"
        >
            {/* The Poster (Behind Number) */}
            <div
                ref={posterRef}
                className="relative z-0 w-full h-full overflow-hidden transition-all duration-400 group-hover:scale-100 bg-zinc-950 [transform:translateZ(0)]"
            >
                <div className="w-full h-full block relative">
                    <img
                        src={`https://image.tmdb.org/t/p/w342${imgPath || ''}`}
                        alt={title || ''}
                        className="object-cover w-full h-full absolute inset-0 text-transparent select-none pointer-events-none"
                        loading={index < 4 ? "eager" : "lazy"}
                    />
                </div>
                <div className="absolute inset-0 ring-0 group-hover:ring-0 pointer-events-none transition-all duration-300" />
            </div>

            {/* The Number (In Front) */}
            <div className={cn(
                "absolute bottom-[8%] md:bottom-[12%] z-10 pointer-events-none select-none",
                displayRank === 1
                    ? "left-[-2%] md:left-[2%]"
                    : isDoubleDigit 
                        ? "left-[-22%] md:left-[-18%]" 
                        : "left-[-12%] md:left-[-10%]"
            )}>
                <span className="top-10-number">
                    {displayRank}
                </span>
            </div>
        </a>
    )
}


// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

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

interface TrendingSliderProps {
    items: SliderItem[]
}

export function TrendingSlider({ items }: TrendingSliderProps) {
    const swiperRef = useRef<SwiperType>(null)
    const [sliderItems, setSliderItems] = useState<SliderItem[]>(items)
    const [isBeginning, setIsBeginning] = useState(true)
    const [isEnd, setIsEnd] = useState(false)

    useEffect(() => {

        // Client-side fetch removed to prioritize SSR data and avoid late loading flashes.
        // Data is now fetched at build/SSR time by Astro and passed as `items`.
    }, [items])

    const maskStyle = useMemo(() => {
        if (isBeginning) return { WebkitMaskImage: 'linear-gradient(to right, black 85%, transparent 100%)', maskImage: 'linear-gradient(to right, black 85%, transparent 100%)' }
        if (isEnd) return { WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 100%)', maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 100%)' }
        return { WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)', maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)' }
    }, [isBeginning, isEnd])

    return (
        <div className={cn(
            "relative group/slider px-[4vw] md:px-[6vw] lg:px-[8vw] min-[1440px]:px-[10vw] min-[1920px]:px-[12vw]",
            "opacity-100"
        )}>
            {/* Left Button */}
            <button
                onClick={() => swiperRef.current?.slidePrev()}
                className={cn(
                    "absolute z-30 flex items-center justify-center transition-all duration-300",
                    "top-1/2 -translate-y-1/2",
                    "left-[1vw] md:left-[3vw] lg:left-[5vw]",
                    "w-[24px] h-[60px] md:h-[80px] rounded-[256px]",
                    "bg-white/10 hover:bg-white/20 md:bg-gray-500/40 md:hover:bg-gray-500/60 backdrop-blur-sm",
                    "text-white",
                    "cursor-pointer flex",
                    isBeginning && "opacity-0 pointer-events-none"
                )}
                disabled={isBeginning}
            >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Right Button */}
            <button
                onClick={() => swiperRef.current?.slideNext()}
                className={cn(
                    "absolute z-30 flex items-center justify-center transition-all duration-300",
                    "top-1/2 -translate-y-1/2",
                    "right-[1vw] md:right-[3vw] lg:right-[5vw]",
                    "w-[24px] h-[60px] md:h-[80px] rounded-[256px]",
                    "bg-white/10 hover:bg-white/20 md:bg-gray-500/40 md:hover:bg-gray-500/60 backdrop-blur-sm",
                    "text-white",
                    "cursor-pointer flex",
                    isEnd && "opacity-0 pointer-events-none"
                )}
                disabled={isEnd}
            >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <Swiper
                modules={[Navigation]}
                onBeforeInit={(swiper: SwiperType) => {
                    swiperRef.current = swiper
                }}
                onAfterInit={(swiper: SwiperType) => {
                    setIsBeginning(swiper.isBeginning)
                    setIsEnd(swiper.isEnd)
                }}
                onSlideChange={(swiper: SwiperType) => {
                    setIsBeginning(swiper.isBeginning)
                    setIsEnd(swiper.isEnd)
                }}
                breakpoints={{
                    0: {
                        slidesPerView: 2.2,
                        spaceBetween: 8,
                        slidesPerGroup: 1
                    },
                    380: {
                        slidesPerView: 2.7,
                        spaceBetween: 10,
                        slidesPerGroup: 1
                    },
                    480: {
                        slidesPerView: 3.2,
                        spaceBetween: 12,
                        slidesPerGroup: 1
                    },
                    640: {
                        slidesPerView: 3.8,
                        spaceBetween: 16,
                        slidesPerGroup: 1
                    },
                    768: {
                        slidesPerView: 4.2,
                        spaceBetween: 24,
                        slidesPerGroup: 1
                    },
                    1024: {
                        slidesPerView: 5.2,
                        spaceBetween: 32,
                        slidesPerGroup: 1
                    },
                    1440: {
                        slidesPerView: 5.5,
                        spaceBetween: 32,
                        slidesPerGroup: 1
                    },
                    1920: {
                        slidesPerView: 6.5,
                        spaceBetween: 32,
                        slidesPerGroup: 1
                    }
                }}
                className="w-full !overflow-visible !py-2 [transform:translateZ(0)]"
                wrapperClass="swiper-wrapper [transform:translateZ(0)] will-change-transform"
                style={maskStyle}
            >
                {sliderItems.map((item, index) => {
                    const isMovie = item.media_type === 'movie' || !item.media_type
                    const route = isMovie ? 'movie' : 'tv'
                    const imgPath = item.posterPath || item.poster_path
                    const title = item.title || item.name
                    const displayRank = index + 1
                    const isDoubleDigit = displayRank >= 10

                    return (
                        <SwiperSlide
                            key={item.id}
                            className="flex items-center [transform:translateZ(0)] will-change-transform"
                        >
                            <MovieCard
                                item={item}
                                index={index}
                                imgPath={imgPath}
                                title={title}
                                displayRank={displayRank}
                                isDoubleDigit={isDoubleDigit}
                            />
                        </SwiperSlide>
                    )
                })}

            </Swiper>
        </div>
    )
}
