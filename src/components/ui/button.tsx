import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "md" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-none cursor-pointer"
    
    const variants = {
      default: "bg-[#E50914] text-white hover:bg-[#E50914]/90 active:scale-95",
      destructive: "bg-red-600 text-white hover:bg-red-600/90 active:scale-95",
      outline: "bg-transparent border border-white/15 hover:bg-white/10 hover:text-white active:scale-95",
      secondary: "bg-[#333333] text-white hover:bg-[#333333]/80 active:scale-95",
      ghost: "hover:bg-white/10 hover:text-white active:scale-95",
      link: "text-[#E50914] underline-offset-4 hover:underline"
    }

    const sizes = {
      default: "h-9 px-4 py-2",
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-5",
      lg: "h-11 px-8 text-base",
      icon: "size-9"
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
