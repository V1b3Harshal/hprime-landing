"use client";

import React from "react"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        id: "item-1",
        title: "Is HPRIME accessible without a subscription?",
        content: "Yes! HPRIME is an open cinema community platform. You can explore trending media, track watchlists, and view 4K trailers seamlessly without any subscription or hidden fees.",
    },
    {
        id: "item-2",
        title: "How is Hprime different from other platforms?",
        content: "Hprime combines discovery, tracking, and community in one place. Think of it as your personal cinema companion — you get smart recommendations, trending lists, detailed cast & crew info, and a beautiful interface to explore global entertainment.",
    },
    {
        id: "item-3",
        title: "What devices does it support?",
        content: "Hprime works beautifully on any modern web browser (Chrome, Firefox, Safari, Edge) across PC, Tablets, and Mobile phones. Our platform is optimized for a fast, responsive experience on every screen size.",
    },
    {
        id: "item-4",
        title: "Can I track movies and shows I've watched?",
        content: "Absolutely! Hprime lets you build your personal watchlist, mark titles as watched, and get recommendations based on your taste. Your cinema journey is always saved.",
    },
    {
        id: "item-5",
        title: "How do I report incorrect or missing metadata?",
        content: "If you spot incorrect metadata, missing cast details, or an issue with information, you can use the 'Global Feedback' button (the floating badge) to report it. Our community moderators verify and update metadata regularly.",
    },
    {
        id: "item-6",
        title: "Can I request a movie or show to be indexed?",
        content: "We are constantly expanding our index. While we don't have a direct request form yet, our smart engine dynamically prioritizes trending global content to ensure you always have access to the latest titles.",
    },
]

export function FaqsSection() {
    return (
        <section id="faqs" className="w-full bg-black py-4 md:py-10 lg:py-12 relative z-[60] font-sans">
            <div className="w-full max-w-[1920px] mx-auto">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3 md:mb-4 font-sans px-6 md:px-16 lg:px-[9.25rem] select-none text-left">
                    Frequently Asked Questions
                </h2>
                
                <div className="px-6 md:px-16 lg:px-[9.25rem]">
                    <Accordion type="single" collapsible defaultValue="item-1" className="w-full flex flex-col gap-2 font-sans">
                        {faqs.map((faq) => (
                            <AccordionItem
                                key={faq.id}
                                value={faq.id}
                                className="bg-zinc-900/20 border-b border-white/5 px-6 rounded-none transition-all duration-300 group font-sans"
                            >
                                <AccordionTrigger className="group flex items-center py-6 hover:no-underline [&>svg]:hidden font-sans">
                                    <span className="text-white pr-4 text-left text-base font-bold md:text-lg tracking-tight font-sans">
                                        {faq.title}
                                    </span>
                                    <div className="text-zinc-400 ml-auto flex shrink-0 items-center justify-center">
                                        {/* Plus SVG */}
                                        <svg 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            width="16" 
                                            height="16" 
                                            viewBox="0 0 24 24" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            strokeWidth="2.5" 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round" 
                                            className="block size-4 group-data-[state=open]:hidden transition-transform duration-200"
                                        >
                                            <line x1="12" y1="5" x2="12" y2="19"></line>
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                        </svg>
                                        {/* Minus SVG */}
                                        <svg 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            width="16" 
                                            height="16" 
                                            viewBox="0 0 24 24" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            strokeWidth="2.5" 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round" 
                                            className="hidden group-data-[state=open]:block size-4 transition-transform duration-200"
                                        >
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                        </svg>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-0 pb-6 font-sans">
                                    <p className="text-zinc-400 text-sm leading-relaxed md:text-base selection:bg-red-500/30 font-sans">
                                        {faq.content}
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    )
}
