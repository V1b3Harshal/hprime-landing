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
import { useSquircle } from "@/lib/squircle";

const FaqAccordionItem = React.forwardRef<
    React.ElementRef<typeof AccordionItem>,
    React.ComponentPropsWithoutRef<typeof AccordionItem>
>(({ className, ...props }, ref) => {
    const squircleRef = useSquircle<HTMLDivElement>({ radius: 16, smoothing: 0.6 })
    React.useImperativeHandle(ref, () => squircleRef.current!)
    return (
        <AccordionItem
            ref={squircleRef}
            className={className}
            {...props}
        />
    )
})
FaqAccordionItem.displayName = "FaqAccordionItem"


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
        title: "Is Hprime free to use?",
        content: "Yes! Hprime is a community-driven platform. Creating an account is completely free — no credit card required. Some premium features may be introduced in the future.",
    },
    {
        id: 2,
        category: "general",
        title: "How is Hprime different from other platforms?",
        content: "Hprime combines discovery, tracking, and community in one place. Think of it as your personal cinema companion — you get smart recommendations, trending lists, detailed cast & crew info, and a beautiful interface to explore global entertainment.",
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
        title: "Can I track movies and shows I've watched?",
        content: "Absolutely! Hprime lets you build your personal watchlist, mark titles as watched, and get recommendations based on your taste. Your cinema journey is always saved.",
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
        <section className="relative w-full bg-black py-8 md:py-12 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 mx-auto max-w-[1920px] px-[4vw] md:px-[6vw] lg:px-[8vw] min-[1440px]:px-[10vw] min-[1920px]:px-[12vw]">
                <div className="flex flex-col items-start gap-2 mb-10 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-sans select-none">
                        Common Questions
                    </h2>
                    <p className="text-neutral-400 text-sm md:text-base max-w-xl">
                        Everything you need to know about the Hprime experience.
                    </p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
                    {/* Category Selector */}
                    <div className="md:col-span-4 flex flex-col gap-2">
                        <div className="flex md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-2 scrollbar-hide">
                            {categories.map((cat) => (
                                <Button
                                    key={cat.id}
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
                            ))}
                        </div>
                    </div>

                    {/* FAQ Content */}
                    <div className="md:col-span-8 flex flex-col gap-6">
                        {currentCategory && (
                            <div className="hidden md:flex items-center gap-2 mb-2 text-red-500/80">
                                <div className="p-1.5 rounded-lg bg-red-500/10">
                                    {currentCategory.icon}
                                </div>
                                <span className="font-bold text-xs uppercase tracking-[0.2em]">
                                    {currentCategory.label}
                                </span>
                            </div>
                        )}

                        <Accordion className="space-y-4" collapsible type="single">
                            {filtered.map((item) => (
                                <FaqAccordionItem
                                    key={item.id}
                                    className="border-none bg-neutral-900/40 hover:bg-neutral-900/60 overflow-hidden transition-all duration-300 group"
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
                                </FaqAccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
}
