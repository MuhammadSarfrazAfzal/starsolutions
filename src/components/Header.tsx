import { useEffect, useState } from 'react'
import { NAV, SITE, whatsappLink } from '../site'
import logo from '../assets/brand/logo-480.webp'
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons'

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Star Solutions, back to top">
      <img src={logo} alt="Star Solutions" width={96} height={46} />
    </a>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__bar" data-intro-nav>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="nav__link">
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--light btn--sm nav__cta" data-magnetic href={whatsappLink('Hi Starsolutions, I would like to talk about growing my business.')} target="_blank" rel="noreferrer">
          Start a project <ArrowUpRight size={16} />
        </a>
        <button className="nav__burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      <div id="menu" className="menu" hidden={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href} style={{ transitionDelay: `${i * 50}ms` }}>
              <a href={n.href} onClick={() => setOpen(false)}>
                <span className="menu__num">0{i + 1}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp {SITE.whatsappDisplay}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </header>
  )
}
