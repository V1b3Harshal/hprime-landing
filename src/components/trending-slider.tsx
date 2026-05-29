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
    const [sliderItems, setSliderItems] = useState<SliderItem[]>(items)
    const [isBeginning, setIsBeginning] = useState(true)
    const [isEnd, setIsEnd] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)

        // Background fetch fresh/live trending items on client mount
        const fetchTrending = async () => {
            try {
                const workerUrl = import.meta.env.PUBLIC_CONTENT_WORKER_URL || "https://content-proxy.v1b3-content.workers.dev";
                const res = await fetch(`${workerUrl}/trending/all/day?language=en-US`);
                if (!res.ok) return;
                const json = await res.json();

                let results: any[] = [];
                if (Array.isArray(json)) {
                    results = json;
                } else if (json?.results && Array.isArray(json.results)) {
                    results = json.results;
                } else if (json?.data && Array.isArray(json.data)) {
                    results = json.data;
                } else if (json?.data?.results && Array.isArray(json.data.results)) {
                    results = json.data.results;
                } else if (json?.items && Array.isArray(json.items)) {
                    results = json.items;
                }

                if (results && results.length > 0) {
                    const mapped = results.slice(0, 10).map((item: any) => ({
                        id: String(item.id),
                        media_type: String(item.type || item.media_type || item.mediaType || 'movie'),
                        posterPath: item.posterPath || item.poster_path || undefined,
                        poster_path: item.poster_path || item.posterPath || undefined,
                        backdropPath: item.backdropPath || item.backdrop_path || undefined,
                        backdrop_path: item.backdrop_path || item.backdropPath || undefined,
                        title: item.title || item.name || undefined,
                        name: item.name || item.title || undefined,
                        ...item
                    }));
                    setSliderItems(mapped);
                }
            } catch (e) {
                console.error("[TrendingSlider] Background live fetch failed", e);
            }
        };

        fetchTrending();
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
                        slidesPerGroup: 1
                    },
                    480: {
                        slidesPerView: 3.8,
                        spaceBetween: 12,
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
                                            className="object-cover w-full h-full absolute inset-0 text-transparent select-none pointer-events-none"
                                            loading={index < 4 ? "eager" : "lazy"}
                                        />
                                    </Enter>
                                    <div className="absolute inset-0 ring-0 group-hover:ring-0 pointer-events-none transition-all duration-300 rounded-[8px] md:rounded-[16px]" />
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
                        </SwiperSlide>
                    )
                })}
            </Swiper>
        </div>
    )
}
