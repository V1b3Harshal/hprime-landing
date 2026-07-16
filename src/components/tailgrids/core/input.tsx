"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  state?: "default" | "success" | "error"
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, state = "default", ...props }, ref) => {
    const baseStyles = "w-full bg-zinc-900/80 border rounded-lg px-4 py-2.5 sm:py-3 text-white placeholder:text-zinc-500 text-xs sm:text-sm outline-none transition-all duration-300 shadow-inner"
    
    const stateStyles = {
      default: "border-white/10 focus:border-white/40 focus:ring-4 focus:ring-white/5",
      error: "border-red-500/70 focus:border-red-500 focus:ring-4 focus:ring-red-500/10",
      success: "border-emerald-500/70 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
    }

    return (
      <input
        ref={ref}
        className={cn(baseStyles, stateStyles[state], className)}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"
