import { NAV, SERVICES, SITE, whatsappLink } from '../site'
import { Clip } from './Media'
import { WhatsAppIcon } from './Icons'
import { Logo } from './Header'
import Brief from './Brief'
import BrandOutro from './BrandOutro'
import MobileBar from './MobileBar'

const YEAR = new Date().getFullYear()

export default function Finale() {
  return (
    <>
      <section className="finale" id="contact" aria-labelledby="finale-title">
        <div className="finale__media" data-finale-media>
          <Clip name="x-skyline" />
          <div className="finale__shade" />
        </div>
        <div className="wrap finale__inner">
          <p className="eyebrow">
            <span className="dot" /> Free consultation
          </p>
          <h2 id="finale-title" className="finale__title" data-reveal>
            Let’s make your <em>phone</em> ring.
          </h2>
          <p className="finale__lede" data-reveal>
            Tell us about your business and what is in the way. We come back with a clear plan and a written quote, free.
          </p>
          <Brief />

          <dl className="contact">
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={whatsappLink()} target="_blank" rel="noreferrer">{SITE.whatsappDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>
                <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">{SITE.address}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <Logo />
              <p>Cold calling, software, ads and marketplace stores. Run from Jhelum, on your clock.</p>
            </div>
            <nav aria-label="Footer: sections">
              <h3>Explore</h3>
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Footer: services">
              <h3>Services</h3>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a href={`#service-${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <BrandOutro />
          <div className="footer__base">
            <span>© {YEAR} Starsolutions, Jhelum</span>
            <span>Footage and photos: Pexels contributors</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with Starsolutions on WhatsApp">
        <WhatsAppIcon size={24} />
      </a>
      <MobileBar />
    </>
  )
}
