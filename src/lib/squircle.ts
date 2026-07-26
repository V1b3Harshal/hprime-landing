import { useRef, useLayoutEffect, useEffect, useState } from "react"
import { getSvgPath } from "figma-squircle"

export interface UseSquircleOptions {
  radius?: number
  smoothing?: number
  border?: {
    width: number
    color: string
  }
  topOnly?: boolean
}

/**
 * Enhanced useSquircle hook for hprime-landing:
 * - Uses Figma superellipse path generation
 * - Subscribes to ResizeObserver for dynamic size updates
 * - Sets CSS Custom Properties (--corner-radius, --corner-smoothing)
 */
export function useSquircle<T extends HTMLElement = HTMLDivElement>({
  radius = 16,
  smoothing = 0.6,
  topOnly = false,
}: UseSquircleOptions = {}) {
  const ref = useRef<T | null>(null)
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 })
  const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

  useIsomorphicLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect
        if (width > 0 && height > 0) {
          setDimensions({ width, height })
        }
      }
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useIsomorphicLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    element.style.setProperty("--corner-radius", `${radius}px`)
    element.style.setProperty("--corner-smoothing", `${smoothing}`)

    if (dimensions.width > 0 && dimensions.height > 0) {
      const actualRadius = Math.min(radius, Math.min(dimensions.width, dimensions.height) / 2)
      const path = getSvgPath({
        width: dimensions.width,
        height: dimensions.height,
        cornerRadius: actualRadius,
        cornerSmoothing: smoothing,
        preserveSmoothing: true,
      })

      element.style.clipPath = `path('${path}')`
      element.style.webkitClipPath = `path('${path}')`
    } else {
      element.style.borderRadius = `${radius}px`
    }
  }, [radius, smoothing, topOnly, dimensions])

  return ref
}

export type BorderConfig = {
  width: number
  color: string
}
