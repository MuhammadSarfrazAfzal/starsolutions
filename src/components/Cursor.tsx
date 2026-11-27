import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/**
 * Desktop-only follower ring. It grows over links and buttons and shows a label over
 * anything marked data-cursor="Label". Buttons marked data-magnetic lean toward the pointer.
 * The native cursor stays visible; touch devices and reduced-motion visitors get nothing.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches,
  )

  useEffect(() => {
    if (!enabled || !ring.current) return
    const el = ring.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })

    const move = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      el.classList.add('is-visible')
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element
      const labelled = t.closest<HTMLElement>('[data-cursor]')
      const interactive = t.closest('a, button, [role="button"], input, select, textarea, label')
      setLabel(labelled?.dataset.cursor ?? '')
      el.classList.toggle('is-label', !!labelled)
      el.classList.toggle('is-link', !labelled && !!interactive)
    }
    const leave = () => el.classList.remove('is-visible')

    // Magnetic buttons
    const magnets = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const cleanups = magnets.map((m) => {
      const mx = gsap.quickTo(m, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      const my = gsap.quickTo(m, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      const onMove = (e: PointerEvent) => {
        const r = m.getBoundingClientRect()
        mx((e.clientX - (r.left + r.width / 2)) * 0.3)
        my((e.clientY - (r.top + r.height / 2)) * 0.4)
      }
      const onLeave = () => {
        mx(0)
        my(0)
      }
      m.addEventListener('pointermove', onMove)
      m.addEventListener('pointerleave', onLeave)
      return () => {
        m.removeEventListener('pointermove', onMove)
        m.removeEventListener('pointerleave', onLeave)
      }
    })

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      cleanups.forEach((c) => c())
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div className="cursor" ref={ring} aria-hidden>
      <span className="cursor__label">{label}</span>
    </div>
  )
}
