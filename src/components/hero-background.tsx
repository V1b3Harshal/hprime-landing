"use client"

import React from "react"
import { getTmdbImage } from "@/lib/image-utils"
import { ImageTrail } from "@/components/ui/image-trail"

export function HeroBackground({ posters, trailImages }: { posters: string[], trailImages?: string[] }) {
    if (!posters || posters.length === 0) return null

    // Responsive column count: 3 on mobile, 5 on tablet, 8 on desktop
    const columnCount = 8;
    const minItemsPerColumn = 12;
    // ensure enough loop items to populate screen safely (if posters array is small)
    const itemsPerColumn = Math.max(minItemsPerColumn, Math.ceil(posters.length / columnCount) + 2);

    const columns: string[][] = Array.from({ length: columnCount }, () => [])

    for (let c = 0; c < columnCount; c++) {
        for (let i = 0; i < itemsPerColumn; i++) {
            const index = (c * itemsPerColumn + i) % posters.length
            if (posters[index]) {
                columns[c].push(posters[index])
            }
        }
    }

    return (
        <div className="absolute inset-0 w-full h-full bg-black overflow-hidden">
            <style>{`
                .masonry-wrapper {
                    width: 100%;
                    max-width: 100%;
                    margin: 0 auto;
                    height: 100%;
                }

                .masonry-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 12px;
                    height: 100%;
                    overflow: hidden;
                }

                @media (min-width: 768px) {
                    .masonry-grid {
                        grid-template-columns: repeat(5, 1fr);
                    }
                }

                @media (min-width: 1280px) {
                    .masonry-grid {
                        grid-template-columns: repeat(8, 1fr);
                    }
                }

                /* Scroll Animations */
                @keyframes scrollVertical {
                    0% { transform: translateY(0) translateZ(0); }
                    100% { transform: translateY(-50%) translateZ(0); }
                }

                .scroll-track {
                    animation: scrollVertical linear infinite;
                    line-height: 0;
                    will-change: transform;
                    transform: translateZ(0);
                }

                /* Hover Triggers */
                .group:hover .overlay-bg {
                    opacity: 1 !important;
                }
                .group:hover .overlay-content {
                    opacity: 1 !important;
                    transform: translateY(0) scale(1) !important;
                }

                /* Entry Animations */
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .animate-fade-in {
                    opacity: 0;
                    animation: fadeIn 0.8s ease forwards;
                    animation-fill-mode: forwards;
                }
                .animate-slide-up {
                    opacity: 0;
                    animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>


            {/* 1. Main Dark Scrim (Bottom to Top fade with dense stops) */}
            <div
                className="absolute inset-0 z-20 pointer-events-none mix-blend-multiply"
                style={{
                    background: `linear-gradient(
                        0deg, 
                        rgba(0, 0, 0, 0.9) 0%,
                        rgba(0, 0, 0, 0.75) 20%, 
                        rgba(0, 0, 0, 0.6) 50%, 
                        rgba(0, 0, 0, 0.4) 80%,
                        rgba(0, 0, 0, 0.2) 100%
                    )`
                }}
            />
            {/* 2. Side Reddish Vignette/Glows (Netflix style) */}
            <div
                className="absolute inset-x-0 h-full z-20 pointer-events-none mix-blend-overlay"
                style={{
                    background: `
                    radial-gradient(40% 50% at 0% 50%, rgba(70, 21, 24, 0.8) 0%, rgba(0, 0, 0, 0) 100%), 
                    radial-gradient(40% 50% at 100% 50%, rgba(70, 21, 24, 0.8) 0%, rgba(0, 0, 0, 0) 100%)
                    `
                }}
            />
            {/* 3. Top Header Fade (Top to Bottom) */}
            <div
                className="absolute inset-x-0 top-0 h-[20vh] md:h-[30vh] z-20 pointer-events-none text-red-50"
                style={{
                    background: `linear-gradient(
                        180deg,
                        rgba(0, 0, 0, 0.9) 0%, 
                        rgba(0, 0, 0, 0.7) 25%, 
                        rgba(0, 0, 0, 0.4) 50%, 
                        rgba(0, 0, 0, 0.1) 75%, 
                        rgba(0, 0, 0, 0) 100%
                    )`
                }}
            />
            {/* 4. Bottom Decorative Stage Curve (Netflix Red Curve Separator) */}
            <div className="absolute inset-x-0 bottom-0 h-[80px] md:h-[100px] overflow-hidden z-30 pointer-events-none">
                <div
                    className="absolute w-[150%] left-[-25%] top-0 h-full border-t-[3px] md:border-t-[4px] border-transparent bg-black"
                    style={{
                        borderTopLeftRadius: '50% 100%',
                        borderTopRightRadius: '50% 100%',
                        backgroundClip: 'padding-box',
                        backgroundImage: `radial-gradient(
                            50% 500% at 50% -420%, 
                            rgba(64, 97, 231, 0.4) 80%, 
                            rgba(0, 0, 0, 1) 100%
                        )`
                    }}
                >
                    {/* The glowing red/magenta line */}
                    <div
                        className="absolute inset-x-0 top-[-3px] md:top-[-4px] bottom-0 z-[-1]"
                        style={{
                            borderTopLeftRadius: '50% 100%',
                            borderTopRightRadius: '50% 100%',
                            background: `linear-gradient(
                                to right, 
                                rgba(33, 13, 22, 0) 10%, 
                                rgba(184, 40, 105, 1) 40%, 
                                rgba(229, 9, 20, 1) 50%, 
                                rgba(184, 40, 105, 1) 60%, 
                                rgba(33, 13, 22, 0) 90%
                            )`
                        }}
                    />
                </div>
            </div>

            {/* MASONRY LOOP SLIDING SECTION */}
            <div className="masonry-wrapper absolute inset-0 z-10 opacity-40 md:opacity-50">
                <div className="masonry-grid">
                    
                    {columns.map((colPosters, i) => {
                        // Alternate directions as per user HTML example
                        const direction = i % 2 === 0 ? "normal" : "reverse"
                        const duration = "500s"

                        // Duplicate array to achieve -50% endless scroll magic
                        const continuousList = [...colPosters, ...colPosters]

                        return (
                            <div
                                key={i}
                                className="scroll-column"
                                style={{
                                    height: '100%',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
                                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
                                    minWidth: 0
                                }}
                            >
                                <div
                                    className="scroll-track"
                                    style={{
                                        animationDuration: duration,
                                        animationDirection: direction,
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}
                                >
                                    {continuousList.map((poster, index) => (
                                        <div
                                            key={index}
                                            className="relative block overflow-hidden group"
                                            style={{
                                                marginBottom: '12px',
                                                borderRadius: '21px',
                                                cursor: 'pointer',
                                                backgroundColor: '#0a0a0a'
                                            }}
                                        >
                                            <img
                                                src={getTmdbImage(poster, 'w342') || undefined}
                                                alt="Poster"
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-auto block transition-transform duration-700 group-hover:scale-110 object-cover"
                                            />

                                            <div
                                                className="absolute inset-0 flex flex-col justify-end p-6 overlay-bg pointer-events-none"
                                                style={{
                                                    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%)',
                                                    opacity: 0,
                                                    transition: 'opacity 0.3s ease'
                                                }}
                                            >
                                                <div
                                                    className="overlay-content pointer-events-none"
                                                    style={{
                                                        opacity: 0,
                                                        transform: 'translateY(20px)',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}

                </div>
            </div>

            {/* Dynamic Image Trail (Only visible on desktop/fine pointer devices) */}
            {trailImages && trailImages.length > 0 && (
                <div className="absolute inset-0 z-[25] pointer-events-none hidden lg:block">
                    <ImageTrail
                        images={trailImages}
                        imageWidth={210}
                        imageHeight={294}
                        duration={1.6}
                        threshold={50}
                    />
                </div>
            )}
        </div>
    )
}
