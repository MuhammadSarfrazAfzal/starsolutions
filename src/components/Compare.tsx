import { COMPARE } from '../site'
import { Photo } from './Media'
import { CheckIcon, CrossIcon } from './Icons'

export default function Compare() {
  return (
    <section className="compare light" aria-labelledby="compare-title">
      <div className="wrap">
        <header className="sec-head sec-head--center">
          <p className="eyebrow">
            <span className="dot" /> Working with us
          </p>
          <h2 id="compare-title" className="sec-title sec-title--dark" data-reveal>
            Five vendors, or <em>one</em> team.
          </h2>
        </header>

        <div className="compare__grid">
          <article className="cmp cmp--without" data-reveal>
            <div className="cmp__media">
              <Photo name="compare-without" sizes="(min-width: 900px) 45vw, 100vw" />
            </div>
            <div className="cmp__body">
              <h3>On your own</h3>
              <ul>
                {COMPARE.without.map((t) => (
                  <li key={t}>
                    <CrossIcon size={16} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <article className="cmp cmp--with" data-reveal>
            <div className="cmp__media">
              <Photo name="compare-with" sizes="(min-width: 900px) 45vw, 100vw" />
            </div>
            <div className="cmp__body">
              <h3>With Starsolutions</h3>
              <ul>
                {COMPARE.with.map((t) => (
                  <li key={t}>
                    <CheckIcon size={16} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
