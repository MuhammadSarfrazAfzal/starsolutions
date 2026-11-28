import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SERVICES, SERVICE_MEDIA, SERVICE_TAGS, whatsappLink } from '../site'
import { Clip, Photo } from './Media'
import { ArrowUpRight, CheckIcon, PlusIcon } from './Icons'

function ServiceMedia({ id, className = '' }: { id: keyof typeof SERVICE_MEDIA; className?: string }) {
  const m = SERVICE_MEDIA[id]
  return m.clip ? (
    <Clip name={m.clip} className={className} />
  ) : (
    <Photo name={m.photo!} sizes="(min-width: 900px) 420px, 100vw" className={className} />
  )
}

/**
 * Big editorial index of services. On wide screens a floating preview with the real footage
 * follows the pointer over the list; every row opens to show what is included.
 */
export default function ServiceIndex() {
  const [hover, setHover] = useState<number | null>(null)
  const [open, setOpen] = useState<number | null>(0)
  const listRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    const preview = previewRef.current
    if (!list || !preview || !window.matchMedia('(hover: hover) and (min-width: 900px)').matches) return
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const r = list.getBoundingClientRect()
      xTo(e.clientX - r.left)
      yTo(e.clientY - r.top)
    }
    list.addEventListener('pointermove', move)
    return () => list.removeEventListener('pointermove', move)
  }, [])

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head">
          <p className="eyebrow eyebrow--dim">
            <span className="dot" /> Services
          </p>
          <h2 id="services-title" className="sec-title" data-reveal>
            Five ways we <em>grow</em> your business.
          </h2>
          <p className="sec-lede" data-reveal>
            Hire us for one, or let one team run all of them. <span className="only-hover">Hover a service to see the work, open</span>
            <span className="only-touch">Tap a service</span> to see what is included.
          </p>
        </header>

        <div className="sx" ref={listRef} onPointerLeave={() => setHover(null)}>
          <div className={`sx__preview ${hover !== null ? 'is-on' : ''}`} ref={previewRef} aria-hidden>
            <div className="sx__preview-inner">
              {SERVICES.map((s, i) => (
                <div key={s.id} className={`sx__preview-item ${hover === i ? 'is-active' : ''}`}>
                  <ServiceMedia id={s.id} />
                </div>
              ))}
            </div>
          </div>

          {SERVICES.map((s, i) => {
            const isOpen = open === i
            return (
              <article key={s.id} className={`sx__row ${isOpen ? 'is-open' : ''}`} id={`service-${s.id}`} onPointerEnter={() => setHover(i)} data-reveal>
                <button className="sx__head" data-cursor={isOpen ? 'Close' : 'Open'} aria-expanded={isOpen} aria-controls={`sx-${s.id}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="sx__num">0{i + 1}</span>
                  <span className="sx__title">{s.title}</span>
                  <span className="sx__tags">
                    {SERVICE_TAGS[s.id].map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <span className="sx__toggle">
                    <PlusIcon size={20} />
                  </span>
                </button>
                <div className="sx__body" id={`sx-${s.id}`} role="region" aria-label={s.title}>
                  <div className="sx__body-inner">
                    <div className="sx__media">
                      <ServiceMedia id={s.id} />
                    </div>
                    <div className="sx__copy">
                      <p className="sx__tagline">{s.tagline}</p>
                      <p className="sx__text">{s.body}</p>
                      <ul className="sx__points">
                        {s.points.map((p) => (
                          <li key={p}>
                            <CheckIcon size={16} /> {p}
                          </li>
                        ))}
                      </ul>
                      <a className="btn btn--light btn--sm" href={whatsappLink(`Hi Starsolutions, I'd like to talk about ${s.title}.`)} target="_blank" rel="noreferrer">
                        Discuss this on WhatsApp <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
