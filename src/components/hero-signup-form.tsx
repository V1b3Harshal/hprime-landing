"use client"

import React, { useState } from "react"

// RFC 5321 compliant email regex — blocks obvious junk/XSS payloads
const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const MAX_EMAIL_LENGTH = 254 // RFC 5321 max

function sanitizeEmail(raw: string): string {
    return raw
        .trim()
        .toLowerCase()
        // strip any characters outside the valid email set
        .replace(/[^a-zA-Z0-9._%+\-@]/g, "")
        .slice(0, MAX_EMAIL_LENGTH)
}

export function HeroSignupForm() {
    const [value, setValue] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [touched, setTouched] = useState(false)

    const validate = (email: string): string | null => {
        if (!email) return "Email is required."
        if (email.length > MAX_EMAIL_LENGTH) return "Email is too long."
        if (!EMAIL_REGEX.test(email)) return "Please enter a valid email address."
        return null
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Only allow characters valid in email addresses — block XSS/injection chars
        const cleaned = e.target.value.replace(/[^a-zA-Z0-9._%+\-@]/g, "").slice(0, MAX_EMAIL_LENGTH)
        setValue(cleaned)
        if (touched) setError(validate(cleaned))
    }

    const handleBlur = () => {
        setTouched(true)
        setError(validate(value))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setTouched(true)

        const email = sanitizeEmail(value)
        const validationError = validate(email)
        if (validationError) {
            setError(validationError)
            return
        }

        setError(null)
        const APP_URL = import.meta.env.PUBLIC_APP_URL || "https://app.hprime.xyz"
        window.location.href = `${APP_URL}/signup?email=${encodeURIComponent(email)}`
    }

    const hasError = touched && !!error

    return (
        <div className="flex flex-col items-center w-full px-3 sm:px-0">
            {/* Autofill override — browser injects its own bg-color; this beats it */}
            <style>{`
                #hero-email:-webkit-autofill,
                #hero-email:-webkit-autofill:hover,
                #hero-email:-webkit-autofill:focus,
                #hero-email:-webkit-autofill:active {
                    -webkit-box-shadow: 0 0 0px 1000px #18181b inset !important;
                    -webkit-text-fill-color: #ffffff !important;
                    caret-color: #ffffff;
                    transition: background-color 9999s ease-in-out 0s;
                }
                @keyframes hero-fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(8px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .hero-social-proof {
                    animation: hero-fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    animation-delay: 500ms;
                    opacity: 0;
                }
            `}</style>

            <form
                onSubmit={handleSubmit}
                noValidate
                className={`w-full max-w-[460px] flex items-center bg-zinc-900/90 border rounded-lg p-1 sm:p-1.5 transition-all duration-300 shadow-2xl mx-auto ${
                    hasError
                        ? "border-red-500/70 ring-2 ring-red-500/20"
                        : "border-white/10 focus-within:border-white/40 focus-within:ring-2 focus-within:ring-white/10"
                }`}
            >
                <input
                    id="hero-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={MAX_EMAIL_LENGTH}
                    value={value}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Email address"
                    aria-label="Email address"
                    aria-invalid={hasError}
                    className="flex-1 bg-transparent px-3 sm:px-5 py-2 sm:py-2.5 text-white placeholder:text-zinc-500 text-xs sm:text-sm outline-none min-w-0"
                    style={{
                        // Belt-and-suspenders autofill bg fix for non-webkit browsers
                        backgroundColor: "transparent",
                        color: "#ffffff",
                    }}
                />
                <button
                    type="submit"
                    className="bg-[#e50914] hover:bg-[#c11119] text-white text-[11px] sm:text-sm font-bold py-2 sm:py-2.5 px-3 sm:px-6 rounded-md flex items-center gap-1 sm:gap-1.5 transition-all duration-200 active:scale-95 whitespace-nowrap cursor-pointer shrink-0"
                >
                    <span>Get Started</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 sm:w-4 sm:h-4">
                        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </form>

            {/* Inline error message */}
            {hasError && (
                <p className="mt-1.5 text-[11px] text-red-400 text-left w-full max-w-[460px] px-1">
                    {error}
                </p>
            )}

            {/* Premium Social Proof Avatar Section */}
            <div className="hero-social-proof mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 select-none">
                {/* Avatar Stack */}
                <div className="flex -space-x-3">
                    <img
                        className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=64&h=64&q=80"
                        alt="Active Member Portrait"
                        width={32}
                        height={32}
                        decoding="async"
                    />
                    <img
                        className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
                        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64&q=80"
                        alt="Active Member Portrait"
                        width={32}
                        height={32}
                        decoding="async"
                    />
                    <img
                        className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
                        src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=64&h=64&q=80"
                        alt="Active Member Portrait"
                        width={32}
                        height={32}
                        decoding="async"
                    />
                    <img
                        className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
                        src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=64&h=64&q=80"
                        alt="Active Member Portrait"
                        width={32}
                        height={32}
                        decoding="async"
                    />
                    <img
                        className="w-8 h-8 rounded-full border-2 border-zinc-950 object-cover shadow-[0_2px_8px_rgba(0,0,0,0.4)] flex-shrink-0"
                        src="https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=64&h=64&q=80"
                        alt="Active Member Portrait"
                        width={32}
                        height={32}
                        decoding="async"
                    />
                </div>

                {/* Subtitle Text */}
                <div className="flex items-center gap-2 text-zinc-400 text-xs sm:text-sm font-medium tracking-wide">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>
                        Joined by <strong className="text-white font-semibold">18,240+</strong> movie lovers this week
                    </span>
                </div>
            </div>
        </div>
    )
}

