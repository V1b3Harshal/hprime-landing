"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal"
}

export function TextField({ className, children, orientation = "vertical", ...props }: TextFieldProps) {
  return (
    <div
      className={cn(
        "flex w-full",
        orientation === "vertical" ? "flex-col gap-1.5" : "flex-row items-center gap-3",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
