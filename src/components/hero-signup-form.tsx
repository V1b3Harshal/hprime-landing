import React from "react"

export function HeroSignupForm() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const email = formData.get("email") as string

        const APP_URL = import.meta.env.PUBLIC_APP_URL || "https://app.hprime.xyz"

        if (email) {
            // Redirect to Next.js app signup on app.hprime.xyz subdomain with query param
            window.location.href = `${APP_URL}/signup?email=${encodeURIComponent(email)}`
        }
    }

    return (
        <div className="flex flex-col items-center w-full px-4 sm:px-0">
            <div className="w-full text-center animate-in fade-in slide-in-from-bottom-2 duration-700">
                <h3 className="text-sm sm:text-lg md:text-[1.3rem] font-normal text-white mb-4 sm:mb-6 drop-shadow-lg font-sans text-center max-w-[800px] mx-auto leading-relaxed">
                    Ready to explore? Enter your email to create a free account.
                </h3>
            </div>
            <form onSubmit={handleSubmit} className="w-full max-w-[600px] flex flex-col sm:flex-row gap-3 sm:gap-2 items-center justify-center mt-2 group">
                <div className="relative w-full sm:max-w-[450px] h-12 sm:h-12 lg:h-16 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-100 fill-mode-both">
                    <div className="relative w-full h-full bg-black/40 rounded-[4px] border border-white/40 focus-within:ring-2 focus-within:ring-white focus-within:border-white transition-all [&:has(input:not(:placeholder-shown):invalid)]:border-red-500 [&:has(input:not(:placeholder-shown):invalid)]:ring-1 [&:has(input:not(:placeholder-shown):invalid)]:ring-red-500 [&:has(input:not(:placeholder-shown):invalid)]:focus-within:ring-red-500 [&:has(input:not(:placeholder-shown):invalid)]:focus-within:border-red-500 mx-auto">
                        <input
                            type="email"
                            name="email"
                            required
                            id="hero-email"
                            className="peer w-full h-full bg-transparent px-4 pt-5 pb-1 text-white text-base sm:text-lg outline-none rounded-[4px]"
                            placeholder=" "
                        />
                        <label
                            htmlFor="hero-email"
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 text-base sm:text-lg transition-all duration-200 peer-focus:top-3 peer-focus:text-xs peer-focus:text-white/70 peer-not-placeholder-shown:top-3 peer-not-placeholder-shown:text-xs pointer-events-none"
                        >
                            Email address
                        </label>
                    </div>
                </div>
                <div className="w-fit sm:w-auto h-12 sm:h-12 lg:h-16 flex-shrink-0 mx-auto sm:mx-0 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-200 fill-mode-both">
                    <button type="submit" className="w-auto h-full px-6 sm:px-8 lg:px-10 bg-[#e50914] hover:bg-[#c11119] text-white text-base sm:text-lg lg:text-xl font-bold rounded-[4px] flex items-center justify-center gap-2 transition-all active:scale-95 whitespace-nowrap">
                        Get Started
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 lg:w-6 lg:h-6">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </form>
        </div>
    )
}
