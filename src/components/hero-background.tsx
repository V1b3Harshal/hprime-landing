"use client"

import React from "react"
import { getTmdbImage } from "@/lib/image-utils"

export function HeroBackground({ posters }: { posters: string[] }) {
    if (!posters || posters.length === 0) return null

    // Always render 8 column DOM nodes; CSS hides the extra ones per breakpoint.
    // Mobile shows 3, tablet shows 5, desktop shows all 8.
    const columnCount = 8;

    // 8 unique items per column is plenty — they're duplicated for the infinite loop,
    // giving 16 items total per track, more than enough to fill the screen.
    const minItemsPerColumn = 8;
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

    // Slightly varied durations so columns don't feel mechanically in-sync
    const durations = [180, 210, 160, 200, 175, 220, 165, 195]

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
                    gap: 6px;
                    height: 100%;
                    overflow: hidden;
                }

                @media (min-width: 768px) {
                    .masonry-grid {
                        grid-template-columns: repeat(5, 1fr);
                        gap: 10px;
                    }
                }

                @media (min-width: 1280px) {
                    .masonry-grid {
                        grid-template-columns: repeat(8, 1fr);
                        gap: 12px;
                    }
                }

                /*
                 * CRITICAL FIX: Hide excess columns per breakpoint.
                 *
                 * Without this, all 8 column divs get placed into a 3-column grid
                 * on mobile, generating 3 implicit rows — each row only gets ~33%
                 * of the container height instead of 100%, completely breaking the
                 * vertical scroll animation.
                 *
                 * By hiding columns beyond the active breakpoint count, the grid
                 * always has exactly the right number of children to fill one row.
                 */

                /* Mobile: show columns 1–3, hide 4–8 */
                .scroll-column:nth-child(n+4) {
                    display: none;
                }

                /* Tablet: show columns 1–5, hide 6–8 */
                @media (min-width: 768px) {
                    .scroll-column:nth-child(n+4) {
                        display: block;
                    }
                    .scroll-column:nth-child(n+6) {
                        display: none;
                    }
                }

                /* Desktop: show all 8 */
                @media (min-width: 1280px) {
                    .scroll-column:nth-child(n+6) {
                        display: block;
                    }
                }

                /* Scroll Animation */
                @keyframes scrollVertical {
                    0%   { transform: translateY(0)    translateZ(0); }
                    100% { transform: translateY(-50%) translateZ(0); }
                }

                .scroll-track {
                    animation: scrollVertical linear infinite;
                    line-height: 0;
                    transform: translateZ(0);
                    /* Limit will-change to tablet+ to spare mobile GPU */
                }

                @media (min-width: 768px) {
                    .scroll-track {
                        will-change: transform;
                    }
                }

                /* Hover Triggers */
                .bg-poster-group:hover .overlay-bg {
                    opacity: 1 !important;
                }
                .bg-poster-group:hover .overlay-content {
                    opacity: 1 !important;
                    transform: translateY(0) scale(1) !important;
                }
            `}</style>


            {/* 1. Main Dark Scrim (Bottom to Top fade) */}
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
                className="absolute inset-x-0 top-0 h-[20vh] md:h-[30vh] z-20 pointer-events-none"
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

            {/* 4. Bottom Decorative Stage Curve */}
            <div className="absolute inset-x-0 bottom-0 h-[50px] sm:h-[65px] md:h-[100px] overflow-hidden z-30 pointer-events-none">
                <div
                    className="absolute w-[150%] left-[-25%] top-0 h-full border-t-[2px] sm:border-t-[3px] md:border-t-[4px] border-transparent bg-black"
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
                        className="absolute inset-x-0 top-[-2px] sm:top-[-3px] md:top-[-4px] bottom-0 z-[-1]"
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
                        // Alternate scroll directions for visual interest
                        const direction = i % 2 === 0 ? "normal" : "reverse"
                        const duration = `${durations[i] ?? 180}s`

                        // Duplicate the array — the track scrolls to -50% then loops seamlessly
                        const continuousList = [...colPosters, ...colPosters]

                        return (
                            <div
                                key={i}
                                className="scroll-column"
                                style={{
                                    height: '100%',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    // Fade edges so cards don't hard-clip at top/bottom
                                    maskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
                                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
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
                                            className="relative block overflow-hidden bg-poster-group"
                                            style={{
                                                // Tighter on mobile, full gap on desktop
                                                marginBottom: '6px',
                                                borderRadius: '10px',
                                                backgroundColor: '#0a0a0a',
                                                flexShrink: 0
                                            }}
                                        >
                                            <img
                                                src={getTmdbImage(poster, 'w185') || undefined}
                                                alt="Poster"
                                                /*
                                                 * First image of each column is likely above the fold —
                                                 * load it eagerly so it paints immediately.
                                                 * The duplicated set (index >= colPosters.length) is
                                                 * offscreen, so keep those lazy.
                                                 */
                                                loading={index === 0 ? "eager" : "lazy"}
                                                decoding="async"
                                                className="w-full h-auto block object-cover"
                                                style={{ display: 'block' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}

                </div>
            </div>
        </div>
    )
}
