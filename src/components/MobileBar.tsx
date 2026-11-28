import { useEffect, useState } from 'react'
import { SITE, whatsappLink } from '../site'
import { WhatsAppIcon } from './Icons'

/**
 * Phone-only action bar: WhatsApp + Call within thumb reach. Appears once the hero has
 * scrolled away and steps aside over the contact section, where the form takes over.
 */
export default function MobileBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    const contact = document.querySelector('#contact')
    if (!hero || !contact) return
    let pastHero = false
    let atContact = false
    const update = () => setShow(pastHero && !atContact)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === contact) atContact = e.isIntersecting
      }
      update()
    }, { threshold: [0, 0.05] })
    io.observe(hero)
    io.observe(contact)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`mbar ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <a className="mbar__wa" href={whatsappLink('Hi Starsolutions, I would like a free consultation.')} target="_blank" rel="noreferrer" tabIndex={show ? 0 : -1}>
        <WhatsAppIcon size={20} /> Free consultation
      </a>
      <a className="mbar__call" href={`tel:+${SITE.whatsappNumber}`} aria-label={`Call ${SITE.whatsappDisplay}`} tabIndex={show ? 0 : -1}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </svg>
        Call
      </a>
    </div>
  )
}
