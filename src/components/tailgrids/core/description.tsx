"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface DescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  state?: "default" | "success" | "error"
}

export function Description({ className, children, state = "default", ...props }: DescriptionProps) {
  const stateClasses = {
    default: "text-zinc-500",
    success: "text-emerald-400",
    error: "text-red-400"
  }

  return (
    <p
      className={cn("text-[11px] sm:text-xs tracking-normal mt-1 text-left block", stateClasses[state], className)}
      {...props}
    >
      {children}
    </p>
  )
}
