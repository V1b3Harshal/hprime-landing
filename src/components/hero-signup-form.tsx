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
        </div>
    )
}
