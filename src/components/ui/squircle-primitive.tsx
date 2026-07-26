import React, { useRef, useState, useLayoutEffect, useEffect } from 'react'
import { getSvgPath } from 'figma-squircle'
import { SquircleProvider, useCornerContext } from './corner-context'

export interface SquircleProps extends React.HTMLAttributes<HTMLDivElement> {
  radius?: number
  smoothing?: number
  padding?: number
  borderWidth?: number
  borderColor?: string
  topOnly?: boolean
  as?: React.ElementType
  children?: React.ReactNode
}

export const Squircle = React.forwardRef<HTMLElement, SquircleProps>(
  (
    {
      radius: explicitRadius,
      smoothing: explicitSmoothing = 0.6,
      padding = 0,
      borderWidth = 0,
      borderColor = 'currentColor',
      topOnly = false,
      as: Component = 'div',
      className = '',
      style = {},
      children,
      ...props
    },
    forwardedRef
  ) => {
    const internalRef = useRef<HTMLElement | null>(null)
    const { radius, smoothing } = useCornerContext(explicitRadius, explicitSmoothing)
    const [bounds, setBounds] = useState<{ width: number; height: number }>({ width: 0, height: 0 })
    const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

    useIsomorphicLayoutEffect(() => {
      const element = internalRef.current
      if (!element) return

      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width, height } = entry.contentRect
          if (width > 0 && height > 0) {
            setBounds({ width, height })
          }
        }
      })

      observer.observe(element)
      return () => observer.disconnect()
    }, [])

    let clipPath = ''
    if (bounds.width > 0 && bounds.height > 0) {
      const actualRadius = Math.min(radius, Math.min(bounds.width, bounds.height) / 2)
      clipPath = getSvgPath({
        width: bounds.width,
        height: bounds.height,
        cornerRadius: actualRadius,
        cornerSmoothing: smoothing,
        preserveSmoothing: true,
      })
    }

    const mergedStyle: React.CSSProperties = {
      ...style,
      '--corner-radius': `${radius}px`,
      '--corner-smoothing': smoothing,
      clipPath: clipPath ? `path('${clipPath}')` : undefined,
      WebkitClipPath: clipPath ? `path('${clipPath}')` : undefined,
      position: 'relative',
    } as React.CSSProperties

    return (
      <SquircleProvider radius={radius} smoothing={smoothing} padding={padding}>
        <Component
          ref={(node: HTMLElement | null) => {
            internalRef.current = node
            if (typeof forwardedRef === 'function') forwardedRef(node)
            else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node
          }}
          className={`squircle-primitive ${className}`}
          style={mergedStyle}
          {...props}
        >
          {children}
          {borderWidth > 0 && clipPath && (
            <svg
              className="absolute inset-0 pointer-events-none w-full h-full"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            >
              <path
                d={clipPath}
                fill="none"
                stroke={borderColor}
                strokeWidth={borderWidth * 2}
              />
            </svg>
          )}
        </Component>
      </SquircleProvider>
    )
  }
)

Squircle.displayName = 'Squircle'
