import { useRef, useLayoutEffect, useEffect } from "react"

interface CornerPathParams {
  a: number;
  b: number;
  c: number;
  d: number;
  p: number;
  arcSectionLength: number;
  cornerRadius: number;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function getPathParamsForCorner(
  cornerRadius: number,
  cornerSmoothing: number,
  roundingAndSmoothingBudget: number = Infinity,
  preserveSmoothing: boolean = true
): CornerPathParams {
  let p = (1 + cornerSmoothing) * cornerRadius;

  if (!preserveSmoothing && p > roundingAndSmoothingBudget) {
    const maxCornerSmoothing = roundingAndSmoothingBudget / cornerRadius - 1;
    cornerSmoothing = Math.max(0, Math.min(cornerSmoothing, maxCornerSmoothing));
    p = Math.min(p, roundingAndSmoothingBudget);
  }

  const arcMeasure = 90 * (1 - cornerSmoothing);
  const arcSectionLength =
    Math.sin(toRadians(arcMeasure / 2)) * cornerRadius * Math.sqrt(2);
  const angleAlpha = (90 - arcMeasure) / 2;
  const p3ToP4Distance = cornerRadius * Math.tan(toRadians(angleAlpha / 2));
  const angleBeta = 45 * cornerSmoothing;
  const c = p3ToP4Distance * Math.cos(toRadians(angleBeta));
  const d = c * Math.tan(toRadians(angleBeta));
  let b = (p - arcSectionLength - c - d) / 3;
  let a = 2 * b;

  if (preserveSmoothing && p > roundingAndSmoothingBudget) {
    const scaleFactor = roundingAndSmoothingBudget / p;
    a *= scaleFactor;
    b *= scaleFactor;
    const scaledC = c * scaleFactor;
    const scaledD = d * scaleFactor;
    const scaledArcLength = arcSectionLength * scaleFactor;
    return {
      a,
      b,
      c: scaledC,
      d: scaledD,
      p: roundingAndSmoothingBudget,
      arcSectionLength: scaledArcLength,
      cornerRadius,
    };
  }

  return {
    a,
    b,
    c,
    d,
    p,
    arcSectionLength,
    cornerRadius,
  };
}

export function drawTopRightCorner(params: CornerPathParams): string {
  const { cornerRadius, a, b, c, d, arcSectionLength } = params;
  if (cornerRadius === 0) return `l ${round(params.p)} 0`;
  const arcCommand = arcSectionLength > 0.01
    ? `a ${round(cornerRadius)} ${round(cornerRadius)} 0 0 1 ${round(arcSectionLength)} ${round(arcSectionLength)}`
    : '';
  return `c ${round(a)} 0 ${round(a + b)} 0 ${round(a + b + c)} ${round(d)} ${arcCommand} c ${round(d)} ${round(c)} ${round(d)} ${round(b + c)} ${round(d)} ${round(a + b + c)}`;
}

export function drawBottomRightCorner(params: CornerPathParams): string {
  const { cornerRadius, a, b, c, d, arcSectionLength } = params;
  if (cornerRadius === 0) return `l 0 ${round(params.p)}`;
  const arcCommand = arcSectionLength > 0.01
    ? `a ${round(cornerRadius)} ${round(cornerRadius)} 0 0 1 ${round(-arcSectionLength)} ${round(arcSectionLength)}`
    : '';
  return `c 0 ${round(a)} 0 ${round(a + b)} ${round(-d)} ${round(a + b + c)} ${arcCommand} c ${round(-c)} ${round(d)} ${round(-b - c)} ${round(d)} ${round(-a - b - c)} ${round(d)}`;
}

export function drawBottomLeftCorner(params: CornerPathParams): string {
  const { cornerRadius, a, b, c, d, arcSectionLength } = params;
  if (cornerRadius === 0) return `l ${round(-params.p)} 0`;
  const arcCommand = arcSectionLength > 0.01
    ? `a ${round(cornerRadius)} ${round(cornerRadius)} 0 0 1 ${round(-arcSectionLength)} ${round(-arcSectionLength)}`
    : '';
  return `c ${round(-a)} 0 ${round(-a - b)} 0 ${round(-a - b - c)} ${round(-d)} ${arcCommand} c ${round(-d)} ${round(-c)} ${round(-d)} ${round(-b - c)} ${round(-d)} ${round(-a - b - c)}`;
}

export function drawTopLeftCorner(params: CornerPathParams): string {
  const { cornerRadius, a, b, c, d, arcSectionLength } = params;
  if (cornerRadius === 0) return `l 0 ${round(-params.p)}`;
  const arcCommand = arcSectionLength > 0.01
    ? `a ${round(cornerRadius)} ${round(cornerRadius)} 0 0 1 ${round(arcSectionLength)} ${round(-arcSectionLength)}`
    : '';
  return `c 0 ${round(-a)} 0 ${round(-a - b)} ${round(d)} ${round(-a - b - c)} ${arcCommand} c ${round(c)} ${round(-d)} ${round(b + c)} ${round(-d)} ${round(a + b + c)} ${round(-d)}`;
}

export function generateSquirclePath(
  width: number,
  height: number,
  radius: number,
  smoothing: number = 0.6,
  inset: number = 0
): string {
  if (width <= 0 || height <= 0 || radius <= 0) {
    return `M 0,0 L ${round(width)},0 L ${round(width)},${round(height)} L 0,${round(height)} Z`;
  }

  if (inset > 0) {
    const w = width - inset * 2;
    const h = height - inset * 2;
    if (w <= 0 || h <= 0) return `M ${round(inset)},${round(inset)} Z`;
    const r = Math.min(radius, w / 2, h / 2);
    const s = Math.max(0, Math.min(1, smoothing));

    const p = (1 + s) * r;
    const arcMeasure = 90 * (1 - s);
    const arcLength = Math.sin(toRadians(arcMeasure / 2)) * r * Math.sqrt(2);
    const angleAlpha = (90 - arcMeasure) / 2;
    const p3ToP4 = r * Math.tan(toRadians(angleAlpha / 2));
    const angleBeta = 45 * s;
    const c = p3ToP4 * Math.cos(toRadians(angleBeta));
    const d = c * Math.tan(toRadians(angleBeta));
    const b = (p - arcLength - c - d) / 3;
    const a = 2 * b;
    const i = inset;

    return `
      M ${round(w - p + i)} ${round(i)}
      c ${round(a)} 0 ${round(a + b)} 0 ${round(a + b + c)} ${round(d)}
      a ${round(r)} ${round(r)} 0 0 1 ${round(arcLength)} ${round(arcLength)}
      c ${round(d)} ${round(c)} ${round(d)} ${round(b + c)} ${round(d)} ${round(a + b + c)}
      L ${round(w + i)} ${round(h - p + i)}
      c 0 ${round(a)} 0 ${round(a + b)} ${round(-d)} ${round(a + b + c)}
      a ${round(r)} ${round(r)} 0 0 1 ${round(-arcLength)} ${round(arcLength)}
      c ${round(-c)} ${round(d)} ${round(-b - c)} ${round(d)} ${round(-a - b - c)} ${round(d)}
      L ${round(p + i)} ${round(h + i)}
      c ${round(-a)} 0 ${round(-a - b)} 0 ${round(-a - b - c)} ${round(-d)}
      a ${round(r)} ${round(r)} 0 0 1 ${round(-arcLength)} ${round(-arcLength)}
      c ${round(-d)} ${round(-c)} ${round(-d)} ${round(-b - c)} ${round(-d)} ${round(-a - b - c)}
      L ${round(i)} ${round(p + i)}
      c 0 ${round(-a)} 0 ${round(-a - b)} ${round(d)} ${round(-a - b - c)}
      a ${round(r)} ${round(r)} 0 0 1 ${round(arcLength)} ${round(-arcLength)}
      c ${round(c)} ${round(-d)} ${round(b + c)} ${round(-d)} ${round(a + b + c)} ${round(-d)}
      Z
    `.replace(/\s+/g, ' ').trim();
  }

  const clampedRadius = Math.min(radius, width / 2, height / 2);
  const clampedSmoothing = Math.max(0, Math.min(1, smoothing));

  const budget = Math.min(width / 2, height / 2);

  const topLeftParams = getPathParamsForCorner(clampedRadius, clampedSmoothing, budget);
  const topRightParams = getPathParamsForCorner(clampedRadius, clampedSmoothing, budget);
  const bottomRightParams = getPathParamsForCorner(clampedRadius, clampedSmoothing, budget);
  const bottomLeftParams = getPathParamsForCorner(clampedRadius, clampedSmoothing, budget);

  return `
    M ${round(width - topRightParams.p)} 0
    ${drawTopRightCorner(topRightParams)}
    L ${round(width)} ${round(height - bottomRightParams.p)}
    ${drawBottomRightCorner(bottomRightParams)}
    L ${round(bottomLeftParams.p)} ${round(height)}
    ${drawBottomLeftCorner(bottomLeftParams)}
    L 0 ${round(topLeftParams.p)}
    ${drawTopLeftCorner(topLeftParams)}
    Z
  `.replace(/\s+/g, ' ').trim();
}

const SVG_NS = 'http://www.w3.org/2000/svg'

export interface BorderConfig {
  width: number
  color?: string
  gradient?: { offset: number | string; color: string }[]
  style?: "solid" | "dashed" | "dotted"
}

export interface UseSquircleOptions {
  radius: number
  smoothing?: number
  border?: BorderConfig
}

function shouldOmitBackground(backgroundColor: string | undefined): boolean {
  if (!backgroundColor) return true
  const lowerColor = backgroundColor.toLowerCase().trim()
  return (
    lowerColor === 'transparent' ||
    lowerColor === 'rgba(0, 0, 0, 0)' ||
    lowerColor === 'rgba(0,0,0,0)'
  )
}

export function createBorderSVG(
  width: number,
  height: number,
  radius: number,
  smoothing: number,
  border: BorderConfig,
  backgroundColor: string | undefined,
  backgroundImage: string | undefined
): SVGSVGElement | null {
  if (typeof document === 'undefined') return null
  if (!border || border.width <= 0) return null

  const borderWidth = Math.max(1, Math.min(8, border.width))
  const { style = 'solid', color = 'transparent', gradient } = border

  const pathData = generateSquirclePath(width, height, radius, smoothing)

  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('class', 'cornerkit-border')
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
  svg.setAttribute('width', String(width))
  svg.setAttribute('height', String(height))
  svg.setAttribute('aria-hidden', 'true')
  svg.style.position = 'absolute'
  svg.style.top = '0'
  svg.style.left = '0'
  svg.style.width = '100%'
  svg.style.height = '100%'
  svg.style.pointerEvents = 'none'
  svg.style.overflow = 'hidden'
  svg.style.zIndex = '-1'

  const defs = document.createElementNS(SVG_NS, 'defs')

  const clipId = 'ck-clip-' + Math.random().toString(36).substring(2, 11)
  const clipPathEl = document.createElementNS(SVG_NS, 'clipPath')
  clipPathEl.setAttribute('id', clipId)
  const clipPath = document.createElementNS(SVG_NS, 'path')
  clipPath.setAttribute('d', pathData)
  clipPathEl.appendChild(clipPath)
  defs.appendChild(clipPathEl)

  let strokeValue = color
  if (gradient && gradient.length >= 2) {
    const gradId = 'ck-grad-' + Math.random().toString(36).substring(2, 11)
    const gradEl = document.createElementNS(SVG_NS, 'linearGradient')
    gradEl.setAttribute('id', gradId)
    gradEl.setAttribute('x1', '0%')
    gradEl.setAttribute('y1', '0%')
    gradEl.setAttribute('x2', '100%')
    gradEl.setAttribute('y2', '100%')

    gradient.forEach((stop) => {
      const stopEl = document.createElementNS(SVG_NS, 'stop')
      const offsetValue = typeof stop.offset === 'number'
        ? `${stop.offset * 100}%`
        : String(stop.offset)
      stopEl.setAttribute('offset', offsetValue)
      stopEl.setAttribute('stop-color', stop.color)
      gradEl.appendChild(stopEl)
    })

    defs.appendChild(gradEl)
    strokeValue = `url(#${gradId})`
  }

  svg.appendChild(defs)

  // Background fill
  if (!shouldOmitBackground(backgroundColor)) {
    const bgPath = document.createElementNS(SVG_NS, 'path')
    bgPath.setAttribute('d', pathData)
    bgPath.setAttribute('fill', backgroundColor!)
    bgPath.setAttribute('stroke', backgroundColor!)
    bgPath.setAttribute('stroke-width', '0.5')
    bgPath.setAttribute('clip-path', `url(#${clipId})`)
    svg.appendChild(bgPath)
  }

  // Border path
  const borderPath = document.createElementNS(SVG_NS, 'path')
  borderPath.setAttribute('fill', 'none')
  borderPath.setAttribute('stroke', strokeValue)

  if (style === 'dotted') {
    const insetPath = generateSquirclePath(width, height, radius, smoothing, borderWidth / 2)
    borderPath.setAttribute('d', insetPath)
    borderPath.setAttribute('stroke-width', String(borderWidth))
    borderPath.setAttribute('stroke-dasharray', '0 6')
    borderPath.setAttribute('stroke-linecap', 'round')
  } else {
    borderPath.setAttribute('d', pathData)
    borderPath.setAttribute('stroke-width', String(borderWidth * 2))
    borderPath.setAttribute('clip-path', `url(#${clipId})`)

    if (style === 'dashed') {
      borderPath.setAttribute('stroke-dasharray', '8 4')
    }
  }

  borderPath.setAttribute('vector-effect', 'non-scaling-stroke')
  borderPath.setAttribute('shape-rendering', 'geometricPrecision')
  svg.appendChild(borderPath)

  return svg
}

export function useSquircle<T extends HTMLElement = HTMLDivElement>({
  radius,
  smoothing = 0.6,
  border,
}: UseSquircleOptions) {
  const ref = useRef<T | null>(null)

  const borderConfigStr = border ? JSON.stringify(border) : ""

  const useIsomorphicLayoutEffect =
    typeof window !== "undefined" ? useLayoutEffect : useEffect

  useIsomorphicLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    let lastWidth = element.offsetWidth || 100
    let lastHeight = element.offsetHeight || 40

    const updateSquircle = (w: number, h: number) => {
      // Remove any existing SVG borders first
      const existing = element.querySelector('.cornerkit-border')
      if (existing) existing.remove()

      if (border && border.width > 0) {
        // SVG-based border mode (eliminates anti-aliased edge fringes)
        element.style.clipPath = ""

        const style = window.getComputedStyle(element)
        const bg = element.dataset['squircleOrigBg'] || style.backgroundColor
        const bgImg = element.dataset['squircleOrigBgImg'] || style.backgroundImage

        if (!element.dataset['squircleOrigBg']) {
          element.dataset['squircleOrigBg'] = style.backgroundColor
          element.dataset['squircleOrigBgImg'] = style.backgroundImage
        }

        const borderSvg = createBorderSVG(w, h, radius, smoothing, border, bg, bgImg)
        if (borderSvg) {
          element.insertBefore(borderSvg, element.firstChild)
        }

        element.style.setProperty('background-color', 'transparent', 'important')
        element.style.setProperty('background-image', 'none', 'important')
        element.style.setProperty('border-color', 'transparent', 'important')

        const computedPosition = style.position
        if (computedPosition === 'static' || computedPosition === '') {
          element.style.position = 'relative'
        }
        element.style.isolation = 'isolate'
      } else {
        // Standard clip-path mode
        const path = generateSquirclePath(w, h, radius, smoothing)
        element.style.clipPath = `path('${path}')`

        // Restore original background styles if present
        const origBg = element.dataset['squircleOrigBg']
        if (origBg) {
          element.style.removeProperty('background-color')
          element.style.removeProperty('background-image')
          delete element.dataset['squircleOrigBg']
          delete element.dataset['squircleOrigBgImg']
        }
      }
    }

    // Initial calculation
    updateSquircle(lastWidth, lastHeight)

    // ResizeObserver to track dimensions
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = (entry.target as HTMLElement).offsetWidth || entry.contentRect.width
        const h = (entry.target as HTMLElement).offsetHeight || entry.contentRect.height
        if (Math.abs(w - lastWidth) >= 1 || Math.abs(h - lastHeight) >= 1) {
          updateSquircle(w, h)
          lastWidth = w
          lastHeight = h
        }
      }
    })

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (ref.current) {
        ref.current.style.clipPath = ""
        const existing = ref.current.querySelector('.cornerkit-border')
        if (existing) existing.remove()
        
        const origBg = ref.current.dataset['squircleOrigBg']
        if (origBg) {
          ref.current.style.removeProperty('background-color')
          ref.current.style.removeProperty('background-image')
          delete ref.current.dataset['squircleOrigBg']
          delete ref.current.dataset['squircleOrigBgImg']
        }
      }
    }
  }, [radius, smoothing, borderConfigStr])

  return ref
}
