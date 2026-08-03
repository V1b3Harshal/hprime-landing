import React, { useState } from "react"
import { TextField } from "@/components/tailgrids/core/text-field"
import { Label } from "@/components/tailgrids/core/label"
import { Description } from "@/components/tailgrids/core/description"
import { Button } from "@/components/tailgrids/core/button"
import { useSquircle } from "@/lib/squircle"
import { cn } from "@/lib/utils"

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
    const [focused, setFocused] = useState(false)
    const [submitAttempted, setSubmitAttempted] = useState(false)


    const validate = (email: string): string | null => {
        if (!email) return "Email is required."
        if (email.length > MAX_EMAIL_LENGTH) return "Email is too long."
        if (!EMAIL_REGEX.test(email)) return "Please enter a valid email address."
        return null
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const cleaned = e.target.value.replace(/[^a-zA-Z0-9._%+\-@]/g, "").slice(0, MAX_EMAIL_LENGTH)
        setValue(cleaned)
        if (touched) setError(validate(cleaned))
    }

    const handleFocus = () => {
        setFocused(true)
        // If the user previously touched or tried to submit, run validation instantly when focusing
        if (touched || submitAttempted) {
            setError(validate(value))
        }
    }

    const handleBlur = () => {
        setFocused(false)
        setTouched(true)
        setSubmitAttempted(false)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setTouched(true)

        const email = sanitizeEmail(value)
        const validationError = validate(email)
        if (validationError) {
            setError(validationError)
            setSubmitAttempted(true)
            return
        }

        setError(null)
        setSubmitAttempted(false)
        const downloadEl = document.getElementById("download")
        if (downloadEl) {
            downloadEl.scrollIntoView({ behavior: "smooth" })
        } else {
            window.location.href = "/HPRIME-Stream-v1.0.apk"
        }
    }

    const showError = !!error && (focused || submitAttempted)
    const inputState = showError ? "error" : (value && !validate(value) ? "success" : "default")

    const borderConfig = {
        width: 2,
        color: inputState === "error"
            ? "rgba(239, 68, 68, 0.7)"
            : inputState === "success"
                ? "rgba(16, 185, 129, 0.7)"
                : focused
                    ? "rgba(255, 255, 255, 0.4)"
                    : "rgba(255, 255, 255, 0.1)"
    }
    const containerRef = useSquircle<HTMLDivElement>({
        radius: 24,
        smoothing: 0.85,
        border: borderConfig
    })

    const containerStateStyles = {
        default: "focus-within:ring-4 focus-within:ring-white/5",
        error: "focus-within:ring-4 focus-within:ring-red-500/10",
        success: "focus-within:ring-4 focus-within:ring-emerald-500/10"
    }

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

            <form onSubmit={handleSubmit} noValidate className="w-full max-w-[460px] mx-auto">
                <TextField className="grid gap-2">
                    <Label htmlFor="hero-email" className="sr-only">Email Address</Label>
                    <div
                        ref={containerRef}
                        className={cn(
                            "w-full flex items-center bg-zinc-950/80 p-1 sm:p-1.5 transition-all duration-300 shadow-2xl",
                            containerStateStyles[inputState]
                        )}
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
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            placeholder="Email address"
                            aria-label="Email address"
                            aria-invalid={showError}
                            className="flex-1 bg-transparent px-4 py-2 sm:py-3 text-white placeholder:text-zinc-500 text-xs sm:text-sm outline-none border-none focus:ring-0"
                            style={{
                                color: "#ffffff",
                            }}
                        />
                        <Button
                            type="submit"
                            variant={inputState === "success" ? "success" : "primary"}
                            size="md"
                            radius={18}
                            smoothing={0.85}
                            className="py-2.5 sm:py-3 px-5 sm:px-6 flex items-center justify-center gap-2 group"
                        >
                            <span>Get Started</span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Button>
                    </div>
                    {showError && (
                        <Description state="error" className="flex items-center gap-1.5 px-1 animate-pulse">
                            <span>⚠️</span> {error}
                        </Description>
                    )}
                    {inputState === "success" && (
                        <Description state="success" className="flex items-center gap-1.5 px-1">
                            <span>✨</span> Email is valid! Press Enter or Click Get Started.
                        </Description>
                    )}
                </TextField>
            </form>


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

