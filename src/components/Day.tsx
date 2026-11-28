import { useRef, useState } from 'react'
import { DAY } from '../site'
import { Clip, Photo } from './Media'

/**
 * "A day with us": a pinned, sideways-scrolling reel across one US workday.
 * On phones it becomes a swipeable carousel with snap points and a step indicator.
 */
export default function Day() {
  const viewport = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // which panel is centred while swiping (phones only; on desktop the viewport never scrolls)
  const onScroll = () => {
    const v = viewport.current
    if (!v) return
    const panels = Array.from(v.querySelectorAll<HTMLElement>('.panel'))
    const mid = v.scrollLeft + v.clientWidth / 2
    let best = 0
    panels.forEach((el, i) => {
      if (Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid) < Math.abs(panels[best].offsetLeft + panels[best].offsetWidth / 2 - mid)) best = i
    })
    setActive(best)
  }
  const goTo = (i: number) => {
    const v = viewport.current
    const el = v?.querySelectorAll<HTMLElement>('.panel')[i]
    if (v && el) v.scrollTo({ left: el.offsetLeft - (v.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <section className="day" id="day" aria-labelledby="day-title">
      <div className="day__pin" data-day-pin>
        <header className="day__head wrap">
          <div>
            <p className="eyebrow eyebrow--dim">
              <span className="dot" /> A day with us
            </p>
            <h2 id="day-title" className="sec-title">
              One workday. <em>Two</em> clocks.
            </h2>
          </div>
          <p className="day__note">
            An example of how a day can be planned. Hours are agreed with every client. Times shown in EST and PKT.
          </p>
        </header>

        <div className="day__progress" aria-hidden>
          <span data-day-progress />
        </div>

        <div className="day__viewport" ref={viewport} onScroll={onScroll}>
          <ol className="day__track" data-day-track>
            {DAY.map((d, i) => (
              <li className="panel" key={d.et}>
                <div className="panel__media">
                  {'clip' in d.media && d.media.clip ? (
                    <Clip name={d.media.clip} />
                  ) : 'photo' in d.media && d.media.photo ? (
                    <Photo name={d.media.photo} sizes="(min-width: 900px) 46vw, 100vw" />
                  ) : null}
                  <div className="panel__shade" />
                </div>
                <div className="panel__times">
                  <span className="panel__time">
                    <small>New York</small>
                    {d.et}
                  </span>
                  <span className="panel__time panel__time--pk">
                    <small>Jhelum</small>
                    {d.pk}
                  </span>
                </div>
                <div className="panel__copy">
                  <span className="panel__num">0{i + 1} / 0{DAY.length}</span>
                  <h3 className="panel__title">{d.title}</h3>
                  <p className="panel__text">{d.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="day__dots" aria-label="A day with us, panels">
          {DAY.map((d, i) => (
            <button
              key={d.et}
              type="button"
              className={i === active ? 'is-on' : ''}
              aria-label={`${d.et} New York: ${d.title}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
            />
          ))}
          <span className="day__swipe">
            {String(active + 1).padStart(2, '0')} / {String(DAY.length).padStart(2, '0')} · Swipe
          </span>
        </div>
      </div>
    </section>
  )
}
