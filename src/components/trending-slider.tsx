import React, { useState, useEffect, useRef, useMemo } from "react"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "../lib/utils"
import { Enter } from "./ui/enter"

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
    const [isBeginning, setIsBeginning] = useState(true)
    const [isEnd, setIsEnd] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const maskStyle = useMemo(() => {
        if (isBeginning) return { WebkitMaskImage: 'linear-gradient(to right, black 85%, transparent 100%)', maskImage: 'linear-gradient(to right, black 85%, transparent 100%)' }
        if (isEnd) return { WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 100%)', maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 100%)' }
        return { WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)', maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)' }
    }, [isBeginning, isEnd])

    return (
        <div className={cn(
            "relative group/slider px-[4vw] md:px-[6vw] lg:px-[8vw] min-[1440px]:px-[10vw] min-[1920px]:px-[12vw]",
            "transition-opacity duration-500",
            mounted ? "opacity-100" : "opacity-0"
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
                        slidesPerView: 3.2,
                        spaceBetween: 8,
                        slidesPerGroup: 1,
                        slidesOffsetBefore: 20
                    },
                    480: {
                        slidesPerView: 3.8,
                        spaceBetween: 12,
                        slidesPerGroup: 1,
                        slidesOffsetBefore: 24
                    },
                    768: {
                        slidesPerView: 4.2,
                        spaceBetween: 24,
                        slidesPerGroup: 1,
                        slidesOffsetBefore: 32
                    },
                    1024: {
                        slidesPerView: 5.2,
                        spaceBetween: 32,
                        slidesPerGroup: 1,
                        slidesOffsetBefore: 40
                    },
                    1440: {
                        slidesPerView: 5.5,
                        spaceBetween: 32,
                        slidesPerGroup: 1,
                        slidesOffsetBefore: 50
                    },
                    1920: {
                        slidesPerView: 6.5,
                        spaceBetween: 32,
                        slidesPerGroup: 1,
                        slidesOffsetBefore: 60
                    }
                }}
                className="w-full !overflow-visible !py-2 [transform:translateZ(0)]"
                wrapperClass="swiper-wrapper [transform:translateZ(0)] will-change-transform"
                style={maskStyle}
            >
                {items.map((item, index) => {
                    const isMovie = item.media_type === 'movie' || !item.media_type
                    const route = isMovie ? 'movie' : 'tv'
                    const imgPath = item.posterPath || item.poster_path
                    const title = item.title || item.name

                    return (
                        <SwiperSlide
                            key={item.id}
                            className="flex items-center [transform:translateZ(0)] will-change-transform"
                        >
                            <a
                                href={`https://app.hprime.xyz/${route}/${item.id}`}
                                className="relative block w-full aspect-[5/7] group select-none overflow-visible"
                            >
                                {/* The Poster (Behind Number) */}
                                <div className="relative z-0 w-full h-full rounded-[8px] md:rounded-[16px] overflow-hidden transition-all duration-400 group-hover:scale-100 border border-white/5 bg-zinc-950 [transform:translateZ(0)]">
                                    <Enter duration={1} blurAmount={0} y={0} delay={Math.min(index * 0.05, 0.5)} className="w-full h-full block relative">
                                        <img
                                            src={`https://image.tmdb.org/t/p/w342${imgPath || ''}`}
                                            alt={title || ''}
                                            className="object-cover w-full h-full absolute inset-0"
                                            loading={index < 4 ? "eager" : "lazy"}
                                        />
                                    </Enter>
                                    <div className="absolute inset-0 ring-0 group-hover:ring-0 pointer-events-none transition-all duration-300 rounded-[8px] md:rounded-[16px]" />
                                </div>

                                {/* The Number (In Front) */}
                                <div className="absolute left-[-10%] md:left-[-8%] bottom-[8%] md:bottom-[12%] z-10 pointer-events-none select-none">
                                    <span className="top-10-number transition-all group-hover:text-black">
                                        {index + 1}
                                    </span>
                                </div>
                            </a>
                        </SwiperSlide>
                    )
                })}
            </Swiper>
        </div>
    )
}
