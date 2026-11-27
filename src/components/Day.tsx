import { DAY } from '../site'
import { Clip, Photo } from './Media'

/**
 * "A day with us": a pinned, sideways-scrolling reel across one US workday.
 * On narrow screens the panels simply stack.
 */
export default function Day() {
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

        <div className="day__viewport">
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
      </div>
    </section>
  )
}
