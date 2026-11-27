import { useState } from 'react'
import { FAQS } from '../site'
import { PlusIcon } from './Icons'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="faq light" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div>
          <p className="eyebrow">
            <span className="dot" /> FAQ
          </p>
          <h2 id="faq-title" className="sec-title sec-title--dark">
            Good <em>questions.</em>
          </h2>
        </div>
        <div className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div className={`qa ${isOpen ? 'is-open' : ''}`} key={f.q}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`qa-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}
                    <span className="qa__icon">
                      <PlusIcon size={18} />
                    </span>
                  </button>
                </h3>
                <div className="qa__a" id={`qa-${i}`} role="region">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
