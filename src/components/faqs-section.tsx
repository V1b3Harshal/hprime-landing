"use client";

import React from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { 
    LayoutGridIcon, 
    ZapIcon, 
    TvIcon, 
    HelpCircleIcon 
} from "lucide-react";
import { Enter } from "@/components/ui/enter";

const categories = [
    {
        icon: <LayoutGridIcon className="size-4" />,
        id: "all",
        label: "All Topics",
    },
    {
        icon: <TvIcon className="size-4" />,
        id: "general",
        label: "General",
    },
    {
        icon: <ZapIcon className="size-4" />,
        id: "discovery",
        label: "Discovery",
    },
    {
        icon: <HelpCircleIcon className="size-4" />,
        id: "support",
        label: "Support",
    },
];

const faqs = [
    {
        id: 1,
        category: "general",
        title: "Is Hprime really free?",
        content: "Yes, Hprime is a community-driven project dedicated to providing zero-cost, ad-free access to cinema metadata, trending lists, and discovery tools. No credit card or subscription is ever required.",
    },
    {
        id: 2,
        category: "general",
        title: "How is it different from Netflix or Prime?",
        content: "Unlike traditional subscription apps, Hprime focuses entirely on global cinema discovery, reviews, and high-fidelity movie/show metadata. It serves as a unified, sleek search index and smart recommendation portal without paywalls or ads.",
    },
    {
        id: 3,
        category: "discovery",
        title: "What devices does it support?",
        content: "Hprime works beautifully on any modern web browser (Chrome, Firefox, Safari, Edge) across PC, Tablets, and Mobile phones. Our platform is optimized for a fast, responsive experience on every screen size.",
    },
    {
        id: 4,
        category: "discovery",
        title: "Are there any advertisements?",
        content: "No. We believe in a pure cinematic experience. Hprime will always remain ad-free and tracking-lite to ensure your discovery and exploration journey is fast and uninterrupted.",
    },
    {
        id: 7,
        category: "support",
        title: "How do I report incorrect or missing metadata?",
        content: "If you spot incorrect metadata, missing cast details, or an issue with information, you can use the 'Global Feedback' button (the floating badge) to report it. Our community moderators verify and update metadata regularly.",
    },
    {
        id: 8,
        category: "support",
        title: "Can I request a movie or show to be indexed?",
        content: "We are constantly expanding our index. While we don't have a direct request form yet, our smart engine dynamically prioritizes trending global content to ensure you always have access to the latest titles.",
    },
];

export function FaqsSection() {
    const [activeCategory, setActiveCategory] = React.useState("all");

    const filtered = faqs.filter((faq) => {
        return activeCategory === "all" || faq.category === activeCategory;
    });

    const currentCategory = categories.find((cat) => cat.id === activeCategory);

    return (
        <section className="relative w-full bg-black py-24 md:py-32 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 mx-auto max-w-[1920px] px-[4vw] md:px-[6vw] lg:px-[8vw] min-[1440px]:px-[10vw] min-[1920px]:px-[12vw]">
                <div className="flex flex-col items-start gap-2 mb-12 md:mb-16">
                    <Enter duration={0.4} y={10} blurAmount={10} start="top 95%">
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#e5e5e5]">
                            Common Questions
                        </h2>
                    </Enter>
                    <Enter duration={0.4} y={10} delay={0.05} blurAmount={10} start="top 95%">
                        <p className="text-[#a0a0a0] text-sm md:text-base max-w-xl">
                            Everything you need to know about the Hprime experience.
                        </p>
                    </Enter>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
                    {/* Category Selector */}
                    <div className="md:col-span-4 flex flex-col gap-2">
                        <div className="flex md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-2 scrollbar-hide">
                            {categories.map((cat, idx) => (
                                <Enter key={cat.id} duration={0.3} y={5} delay={idx * 0.02} start="top 95%" blurAmount={5}>
                                    <Button
                                        onClick={() => setActiveCategory(cat.id)}
                                        className={`
                                            w-full justify-start gap-3 h-12 rounded-xl transition-all duration-300
                                            ${activeCategory === cat.id 
                                                ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]" 
                                                : "text-neutral-500 hover:text-white hover:bg-white/5"}
                                        `}
                                        variant="ghost"
                                    >
                                        <div className={activeCategory === cat.id ? "text-red-500" : "text-neutral-500"}>
                                            {cat.icon}
                                        </div>
                                        <span className="font-medium tracking-wide">{cat.label}</span>
                                    </Button>
                                </Enter>
                            ))}
                        </div>
                    </div>

                    {/* FAQ Content */}
                    <div className="md:col-span-8 flex flex-col gap-6">
                        <Enter duration={0.4} y={5} delay={0.1} start="top 95%" blurAmount={5}>
                            {currentCategory && (
                                <div className="flex items-center gap-2 mb-2 text-red-500/80">
                                    <div className="p-1.5 rounded-lg bg-red-500/10">
                                        {currentCategory.icon}
                                    </div>
                                    <span className="font-bold text-xs uppercase tracking-[0.2em]">
                                        {currentCategory.label}
                                    </span>
                                </div>
                            )}
                        </Enter>

                        <Accordion className="space-y-4" collapsible type="single">
                            {filtered.map((item, idx) => (
                                <Enter key={item.id} duration={0.4} y={10} delay={0.1 + idx * 0.03} start="top 95%" blurAmount={10}>
                                    <AccordionItem
                                        className="border-none bg-neutral-900/40 hover:bg-neutral-900/60 rounded-2xl overflow-hidden transition-all duration-300 group"
                                        value={item.id.toString()}
                                    >
                                        <AccordionTrigger className="px-6 py-5 text-left text-neutral-200 hover:text-white hover:no-underline transition-colors">
                                            <span className="text-base md:text-lg font-semibold tracking-tight leading-relaxed">
                                                {item.title}
                                            </span>
                                        </AccordionTrigger>

                                        <AccordionContent className="px-6 pb-6 text-neutral-400 leading-relaxed text-sm md:text-base selection:bg-red-500/30">
                                            {item.content}
                                        </AccordionContent>
                                    </AccordionItem>
                                </Enter>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
}
