"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useSquircle, type BorderConfig } from "@/lib/squircle"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "success" | "ghost"
  size?: "xs" | "sm" | "md" | "lg"
  radius?: number
  smoothing?: number
  border?: BorderConfig
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", radius = 8, smoothing = 0.6, border, children, ...props }, ref) => {
    const defaultBorder = variant === "secondary" ? { width: 1, color: "rgba(255, 255, 255, 0.1)" } : undefined
    const finalBorder = border !== undefined ? border : defaultBorder

    const buttonRef = useSquircle<HTMLButtonElement>({ radius, smoothing, border: finalBorder })
    React.useImperativeHandle(ref, () => buttonRef.current!)

    const baseStyles = "inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 active:scale-95 whitespace-nowrap cursor-pointer shrink-0 disabled:pointer-events-none disabled:opacity-50 outline-none focus:ring-4 rounded-lg"
    
    const variants = {
      primary: "bg-[#e50914] hover:bg-[#c11119] text-white focus:ring-[#e50914]/20",
      secondary: "bg-zinc-800 hover:bg-zinc-700 text-white focus:ring-white/5",
      danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-600/20",
      success: "bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-650/20",
      ghost: "text-zinc-400 hover:text-white hover:bg-white/5 focus:ring-white/5"
    }

    const sizes = {
      xs: "text-[10px] sm:text-xs py-1.5 px-3",
      sm: "text-xs sm:text-sm py-2 px-4",
      md: "text-xs sm:text-sm py-2.5 px-5 sm:px-6",
      lg: "text-sm sm:text-base py-3 px-6 sm:px-8"
    }

    return (
      <button
        ref={buttonRef}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"

