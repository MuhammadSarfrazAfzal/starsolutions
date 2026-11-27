import { CHANNELS, SITE, whatsappLink } from '../site'
import { Clip } from './Media'
import { ArrowUpRight, WhatsAppIcon } from './Icons'
import { nyBusinessHours, timeIn, useNow } from './Clock'

export default function Hero() {
  const now = useNow()
  const open = nyBusinessHours(now)

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media" data-hero-media>
        <Clip name="x-hero" eager className="hero__video" />
        <div className="hero__shade" />
      </div>

      <div className="hero__inner" data-hero-content>
        <p className="eyebrow hero__eyebrow" data-intro>
          <span className="dot" />
          <span>
            Jhelum<span className="hide-sm">, Pakistan</span> <span className="eyebrow__arrow">→</span>{' '}
            <span className="hide-sm">businesses in the </span>USA
          </span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Your growth team,</span></span>
          <span className="line"><span>on <em>your</em> clock.</span></span>
        </h1>

        <div className="hero__row">
          <p className="hero__lede" data-intro>
            Cold calling, software, paid ads, TikTok Shop and eBay, run by a team that spent fifteen years selling
            iPhones to American customers, and that plans its hours around yours.
          </p>
          <div className="hero__ctas" data-intro>
            <a className="btn btn--accent" data-magnetic href={whatsappLink('Hi Starsolutions, I would like a free consultation.')} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} /> Free consultation
            </a>
            <a className="btn btn--ghost" data-magnetic href="#services">
              What we run <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__bar" data-intro>
        <div className="clock">
          <span className="clock__city">New York</span>
          <span className="clock__time">{timeIn('ny', now)}</span>
        </div>
        <div className="clock__link" aria-hidden>
          <span />
        </div>
        <div className="clock">
          <span className="clock__city">Jhelum</span>
          <span className="clock__time">{timeIn('pk', now)}</span>
        </div>
        <p className="hero__status">
          <span className={`pulse ${open ? 'pulse--on' : ''}`} />
          {open ? 'Business hours in New York right now.' : 'After hours in New York right now.'}{' '}
          <span className="hero__status-dim">We plan our hours around yours.</span>
        </p>
        <a className="hero__phone" href={whatsappLink()} target="_blank" rel="noreferrer">
          {SITE.whatsappDisplay}
        </a>
      </div>

      <div className="ticker" aria-label="Channels we work in">
        <div className="ticker__track" data-ticker>
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1}>
              {CHANNELS.map((c) => (
                <li key={c}>
                  {c}
                  <span className="ticker__star">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
