"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ className, children, ...props }: LabelProps) {
  return (
    <label
      className={cn("text-xs sm:text-sm font-semibold tracking-wide text-zinc-300 select-none text-left block", className)}
      {...props}
    >
      {children}
    </label>
  )
}
