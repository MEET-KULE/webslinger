import { cn } from '@/lib/utils'

/**
 * A radial spider-web emanating from a corner.
 * Purely decorative — hidden from screen readers.
 */
export function CornerWeb({
  className,
  origin = 'top-left',
}: {
  className?: string
  origin?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}) {
  const transforms: Record<string, string> = {
    'top-left': '',
    'top-right': 'scale(-1,1) translate(-200,0)',
    'bottom-left': 'scale(1,-1) translate(0,-200)',
    'bottom-right': 'scale(-1,-1) translate(-200,-200)',
  }

  // Radial spokes + concentric arcs anchored at (0,0)
  const spokes = Array.from({ length: 7 }, (_, i) => {
    const angle = (i / 6) * (Math.PI / 2)
    const x = Math.cos(angle) * 260
    const y = Math.sin(angle) * 260
    return <line key={i} x1="0" y1="0" x2={x} y2={y} />
  })

  const rings = [40, 80, 120, 160, 200].map((r, ri) => {
    const pts = Array.from({ length: 7 }, (_, i) => {
      const angle = (i / 6) * (Math.PI / 2)
      return `${Math.cos(angle) * r},${Math.sin(angle) * r}`
    })
    return <polyline key={ri} points={pts.join(' ')} />
  })

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={cn('pointer-events-none absolute h-64 w-64 text-primary/20', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
    >
      <g transform={transforms[origin]}>
        {spokes}
        {rings}
      </g>
    </svg>
  )
}

/**
 * A subtle full-bleed web grid used as a section backdrop.
 */
export function WebField({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 800 600"
      fill="none"
    >
      <defs>
        <radialGradient id="webFade" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="webMask">
          <rect width="800" height="600" fill="url(#webFade)" />
        </mask>
      </defs>
      <g mask="url(#webMask)" stroke="currentColor" strokeWidth="0.5" className="text-primary/25">
        {Array.from({ length: 14 }, (_, i) => {
          const angle = (i / 14) * Math.PI * 2
          return (
            <line
              key={i}
              x1="400"
              y1="280"
              x2={400 + Math.cos(angle) * 700}
              y2={280 + Math.sin(angle) * 700}
            />
          )
        })}
        {[60, 120, 190, 270, 360, 460].map((r) => (
          <polygon
            key={r}
            points={Array.from({ length: 14 }, (_, i) => {
              const angle = (i / 14) * Math.PI * 2
              return `${400 + Math.cos(angle) * r},${280 + Math.sin(angle) * r}`
            }).join(' ')}
          />
        ))}
      </g>
    </svg>
  )
}

/**
 * Decorative web corner bracket for cards.
 */
export function WebCorner({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 60"
      className={cn('pointer-events-none absolute h-14 w-14 text-primary/40', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 0 L60 0 M0 0 L0 60" />
      <path d="M0 0 L44 44" strokeWidth="0.6" className="text-primary/25" />
      <path d="M18 0 A18 18 0 0 1 0 18" strokeWidth="0.6" />
      <path d="M34 0 A34 34 0 0 1 0 34" strokeWidth="0.5" className="text-primary/25" />
    </svg>
  )
}
