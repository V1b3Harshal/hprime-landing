import React from "react"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { useSquircle } from "@/lib/squircle"

const faqs = [
    {
        id: 1,
        title: "Is Hprime free to use?",
        content: "Yes! Hprime is a community-driven platform. Creating an account is completely free — no credit card required. Some premium features may be introduced in the future.",
    },
    {
        id: 2,
        title: "How is Hprime different from other platforms?",
        content: "Hprime combines discovery, tracking, and community in one place. Think of it as your personal cinema companion — you get smart recommendations, trending lists, detailed cast & crew info, and a beautiful interface to explore global entertainment.",
    },
    {
        id: 3,
        title: "What devices does it support?",
        content: "Hprime works beautifully on any modern web browser (Chrome, Firefox, Safari, Edge) across PC, Tablets, and Mobile phones. Our platform is optimized for a fast, responsive experience on every screen size.",
    },
    {
        id: 4,
        title: "Can I track movies and shows I've watched?",
        content: "Absolutely! Hprime lets you build your personal watchlist, mark titles as watched, and get recommendations based on your taste. Your cinema journey is always saved.",
    },
    {
        id: 7,
        title: "How do I report incorrect or missing metadata?",
        content: "If you spot incorrect metadata, missing cast details, or an issue with information, you can use the 'Global Feedback' button (the floating badge) to report it. Our community moderators verify and update metadata regularly.",
    },
    {
        id: 8,
        title: "Can I request a movie or show to be indexed?",
        content: "We are constantly expanding our index. While we don't have a direct request form yet, our smart engine dynamically prioritizes trending global content to ensure you always have access to the latest titles.",
    },
]

const FaqCard = ({ item }: { item: typeof faqs[0] }) => {
    const squircleRef = useSquircle<HTMLDivElement>({
        radius: 16,
        smoothing: 0.8,
        border: { width: 1, color: "rgba(255, 255, 255, 0.05)" }
    })

    return (
        <div
            ref={squircleRef}
            className="border-none bg-black/20 hover:bg-black/35 overflow-hidden transition-all duration-300 group"
        >
            <AccordionItem
                value={item.id.toString()}
                className="border-none"
            >
                <AccordionTrigger className="px-6 py-5 text-left text-neutral-200 hover:text-white hover:no-underline transition-colors [&_[data-slot=accordion-trigger-icon]]:!hidden">
                    <span className="text-base md:text-lg font-semibold tracking-tight leading-relaxed pr-4 flex-1">
                        {item.title}
                    </span>
                    <div className="text-zinc-500 ml-auto flex shrink-0 items-center justify-center">
                        {/* Plus SVG */}
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2.5" 
                            stroke-linecap="round" 
                            stroke-linejoin="round" 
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
                            stroke-linecap="round" 
                            stroke-linejoin="round" 
                            className="hidden size-4 group-data-[state=open]:block transition-transform duration-200"
                        >
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </div>
                </AccordionTrigger>

                <AccordionContent className="px-6 pb-6 text-neutral-400 leading-relaxed text-sm md:text-base selection:bg-red-500/30">
                    {item.content}
                </AccordionContent>
            </AccordionItem>
        </div>
    )
}

export function FaqsSection() {
    const outerRef = useSquircle<HTMLDivElement>({
        radius: 28,
        smoothing: 0.85,
        border: { width: 2, color: "rgba(255, 255, 255, 0.08)" }
    })

    const innerRef = useSquircle<HTMLDivElement>({
        radius: 24,
        smoothing: 0.85
    })

    return (
        <section id="faqs" className="w-full px-4 py-16 md:px-6 bg-black relative z-[60]">
            <div
                ref={outerRef}
                className="mx-auto max-w-4xl overflow-hidden bg-neutral-900/30"
            >
                <div className="p-1">
                    <div
                        ref={innerRef}
                        className="bg-zinc-900/40 shadow-2xl px-6 py-12 sm:px-10 sm:py-16 md:px-16"
                    >
                        {/* Title Block */}
                        <div className="mb-12 flex flex-col items-center text-center">
                            <span className="bg-zinc-800/60 border border-white/5 text-zinc-300 mb-4 inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
                                General Support
                            </span>
                            <h2 className="text-white max-w-2xl text-3xl font-black tracking-tight md:text-5xl leading-tight">
                                Frequently Asked Questions
                            </h2>
                        </div>

                        {/* FAQ Accordion list */}
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            {faqs.map((faq) => (
                                <FaqCard key={faq.id} item={faq} />
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    )
}
