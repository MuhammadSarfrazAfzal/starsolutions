import { useId } from 'react'
import { LOGO } from './logoPaths'

/**
 * Star Solutions logo, redrawn as vector from the brand's 3D logo film for the dark site:
 * the S keeps its blue-over-magenta core inside a light shell, "tar" is bone white and
 * SOLUTIONS carries the brand gradient between two rules.
 *
 * variant="full": stacked lockup. variant="mark": the S alone (favicon, small spaces).
 * Parts carry data-logo-* hooks so the intro can animate them.
 */
export default function BrandLogo({
  variant = 'full',
  className = '',
  title = 'Star Solutions',
}: {
  variant?: 'full' | 'mark'
  className?: string
  title?: string
}) {
  const uid = useId().replace(/:/g, '')
  const core = `core-${uid}`
  const sub = `sub-${uid}`
  const clip = `clip-${uid}`
  const d = variant === 'mark' ? LOGO.mark : LOGO.full

  const S = (
    <g data-logo-s mask={`url(#${clip})`}>
      {/* one masked shape: light shell, coloured core, no seam at any size */}
      <path d={LOGO.full.s} fill="var(--logo-ink, #f2efe8)" stroke="var(--logo-ink, #f2efe8)" strokeWidth={8} />
      <path d={LOGO.full.s} fill={`url(#${core})`} stroke="var(--logo-ink, #f2efe8)" strokeWidth={22} strokeLinejoin="round" />
    </g>
  )

  return (
    <svg className={`brand-logo brand-logo--${variant} ${className}`} viewBox={d.viewBox} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={core} x1="0" y1="0.15" x2="0.55" y2="1">
          <stop offset="0.45" stopColor="#3b22ff" />
          <stop offset="0.55" stopColor="#c3179f" />
        </linearGradient>
        <linearGradient id={sub} x1="0" x2="1">
          <stop offset="0" stopColor="#9a8cff" />
          <stop offset="1" stopColor="#ee62cf" />
        </linearGradient>
        <mask id={clip} maskUnits="userSpaceOnUse" x="-50" y="-50" width="600" height="400">
          <path d={LOGO.full.s} fill="#fff" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
        </mask>
      </defs>
      {S}
      {variant === 'full' && (
        <>
          <path data-logo-tar d={LOGO.full.tar} fill="var(--logo-ink, #f2efe8)" stroke="var(--logo-ink, #f2efe8)" strokeWidth={6} strokeLinejoin="round" />
          <path data-logo-sub d={LOGO.full.sub} fill={`url(#${sub})`} />
          {LOGO.full.lines.map((l, i) => (
            <rect
              key={i}
              data-logo-line={i === 0 ? 'l' : 'r'}
              x={l.x}
              y={l.y}
              width={l.w}
              height={l.h}
              rx={l.h / 2}
              fill="var(--logo-ink, #f2efe8)"
              opacity={0.4}
            />
          ))}
        </>
      )}
    </svg>
  )
}
