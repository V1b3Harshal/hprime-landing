import * as React from "react"
import { cn } from "@/lib/utils"
import { useSquircle, type BorderConfig } from "@/lib/squircle"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "md" | "lg" | "icon"
  radius?: number
  smoothing?: number
  border?: BorderConfig
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", radius = 8, smoothing = 0.6, border, ...props }, ref) => {
    const defaultBorder = variant === "outline" ? { width: 1, color: "rgba(255, 255, 255, 0.15)" } : undefined
    const finalBorder = border !== undefined ? border : defaultBorder

    const buttonRef = useSquircle<HTMLButtonElement>({ radius, smoothing, border: finalBorder })
    React.useImperativeHandle(ref, () => buttonRef.current!)

    const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] rounded-lg"
    
    const variants = {
      default: "bg-[#E50914] text-white hover:bg-[#E50914]/90",
      destructive: "bg-red-600 text-white hover:bg-red-600/90",
      outline: "bg-transparent hover:bg-white/10 hover:text-white",
      secondary: "bg-[#333333] text-white hover:bg-[#333333]/80",
      ghost: "hover:bg-white/10 hover:text-white",
      link: "text-[#E50914] underline-offset-4 hover:underline"
    }

    const sizes = {
      default: "h-9 px-4 py-2",
      sm: "h-8 px-3",
      md: "h-10 px-5",
      lg: "h-11 px-8",
      icon: "size-9"
    }

    return (
      <button
        ref={buttonRef}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

