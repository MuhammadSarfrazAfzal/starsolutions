import { FACTS, STORY_LESSONS } from '../site'
import { Photo } from './Media'

export default function Story() {
  return (
    <section className="story light" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <div className="story__grid">
          <div className="story__big" aria-hidden>
            <span data-count="15">15</span>
          </div>
          <div className="story__intro">
            <p className="eyebrow">
              <span className="dot" /> Our story
            </p>
            <h2 id="story-title" className="sec-title sec-title--dark" data-reveal>
              We were sellers <em>before</em> we were an agency.
            </h2>
            <p className="sec-lede sec-lede--dark" data-reveal>
              Starsolutions grew out of fifteen years of running our own iPhone store business in the USA. Sourcing,
              listings, ads, shipping and returns were never theory to us. They paid our bills.
            </p>
          </div>
        </div>

        <div className="story__media" data-reveal>
          <figure className="story__photo story__photo--wide" data-parallax>
            <Photo name="bento-iphones" sizes="(min-width: 900px) 62vw, 100vw" />
          </figure>
          <figure className="story__photo story__photo--tall" data-parallax-slow>
            <Photo name="story-phone" sizes="(min-width: 900px) 30vw, 100vw" />
          </figure>
        </div>

        <ol className="lessons">
          {STORY_LESSONS.map((l, i) => (
            <li key={l.title} data-reveal>
              <span className="lessons__num">0{i + 1}</span>
              <h3>{l.title}</h3>
              <p>{l.body}</p>
            </li>
          ))}
        </ol>

        <dl className="facts">
          {FACTS.map((f) => (
            <div className="fact" key={f.unit} data-reveal>
              <dt>
                <span className="fact__value">{f.value}</span>
                <span className="fact__unit">{f.unit}</span>
              </dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
