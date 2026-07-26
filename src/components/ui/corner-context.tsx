import React, { createContext, useContext } from 'react'

export interface CornerContextValue {
  radius: number
  smoothing: number
  padding: number
}

const CornerContext = createContext<CornerContextValue | null>(null)

export interface SquircleProviderProps {
  radius?: number
  smoothing?: number
  padding?: number
  children: React.ReactNode
}

/**
 * SquircleProvider passes corner settings down to child components.
 * Nested components can derive their own corner radius based on the parent's radius & padding.
 */
export const SquircleProvider: React.FC<SquircleProviderProps> = ({
  radius = 16,
  smoothing = 0.6,
  padding = 0,
  children,
}) => {
  const parent = useContext(CornerContext)

  const effectiveRadius = radius ?? (parent ? Math.max(0, parent.radius - parent.padding) : 16)
  const effectiveSmoothing = smoothing ?? (parent ? parent.smoothing : 0.6)

  return (
    <CornerContext.Provider
      value={{
        radius: effectiveRadius,
        smoothing: effectiveSmoothing,
        padding,
      }}
    >
      {children}
    </CornerContext.Provider>
  )
}

export function useCornerContext(overrideRadius?: number, overrideSmoothing?: number) {
  const context = useContext(CornerContext)

  const radius = overrideRadius ?? (context ? Math.max(0, context.radius - context.padding) : 16)
  const smoothing = overrideSmoothing ?? (context ? context.smoothing : 0.6)

  return {
    radius,
    smoothing,
    parentContext: context,
  }
}
