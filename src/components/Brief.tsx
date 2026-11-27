import { useMemo, useState } from 'react'
import { SERVICES, mailtoLink, whatsappLink } from '../site'
import { ArrowUpRight, WhatsAppIcon } from './Icons'

const SHORT: Record<string, string> = {
  calling: 'Cold calling',
  software: 'Software',
  ads: 'Google & Meta ads',
  tiktok: 'TikTok Shop',
  ebay: 'eBay store',
}

function detectZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ')
  } catch {
    return ''
  }
}

/**
 * Project brief that turns into a ready-to-send WhatsApp message or email.
 * Nothing is stored or sent anywhere by the page itself.
 */
export default function Brief() {
  const [picked, setPicked] = useState<string[]>([])
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [notes, setNotes] = useState('')
  const [zone] = useState(detectZone)

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const message = useMemo(() => {
    const lines = ['Hi Starsolutions,']
    lines.push(name ? `I'm ${name}${business ? ` from ${business}` : ''}.` : business ? `I'm writing from ${business}.` : '')
    if (picked.length) lines.push(`I'm interested in: ${picked.map((p) => SHORT[p]).join(', ')}.`)
    if (notes) lines.push(notes)
    if (zone) lines.push(`My time zone: ${zone}.`)
    lines.push('Could we set up a free consultation?')
    return lines.filter(Boolean).join('\n')
  }, [picked, name, business, notes, zone])

  return (
    <form className="brief" onSubmit={(e) => e.preventDefault()} aria-labelledby="brief-title" data-reveal>
      <div className="brief__head">
        <h3 id="brief-title">Build your brief</h3>
        <p>Pick what you need. We turn it into a message you can send in one tap.</p>
      </div>

      <fieldset className="brief__chips">
        <legend className="sr-only">Services you are interested in</legend>
        {SERVICES.map((s) => {
          const on = picked.includes(s.id)
          return (
            <button type="button" key={s.id} className={`chip ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(s.id)}>
              <span className="chip__dot" />
              {SHORT[s.id]}
            </button>
          )
        })}
      </fieldset>

      <div className="brief__fields">
        <label className="field">
          <span>Your name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Jordan Smith" />
        </label>
        <label className="field">
          <span>Business or website</span>
          <input value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" placeholder="yourstore.com" />
        </label>
        <label className="field field--wide">
          <span>What is getting in the way?</span>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="e.g. we get clicks but few sales" />
        </label>
      </div>

      <div className="brief__actions">
        <a className="btn btn--accent" data-magnetic href={whatsappLink(message)} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} /> Send on WhatsApp
        </a>
        <a className="btn btn--ghost" href={mailtoLink('Project brief', message)}>
          Send by email <ArrowUpRight size={16} />
        </a>
        {zone && <span className="brief__zone">Time zone detected: {zone}</span>}
      </div>
    </form>
  )
}
