"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "success" | "ghost"
  size?: "xs" | "sm" | "md" | "lg"
  radius?: number
  smoothing?: number
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 active:scale-95 whitespace-nowrap cursor-pointer shrink-0 disabled:pointer-events-none disabled:opacity-50 outline-none focus:ring-4 rounded-none"
    
    const variants = {
      primary: "bg-[#e50914] hover:bg-[#c11119] text-white focus:ring-[#e50914]/20",
      secondary: "bg-zinc-800 hover:bg-zinc-700 text-white focus:ring-white/5 border border-white/10",
      danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-600/20",
      success: "bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-650/20",
      ghost: "text-zinc-400 hover:text-white hover:bg-white/5 focus:ring-white/5"
    }

    const sizes = {
      xs: "text-[10px] sm:text-xs py-1.5 px-3 rounded-none",
      sm: "text-xs sm:text-sm py-2 px-4 rounded-none",
      md: "text-xs sm:text-sm py-2.5 px-5 sm:px-6 rounded-none",
      lg: "text-sm sm:text-base py-3 px-6 sm:px-8 rounded-none"
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"
