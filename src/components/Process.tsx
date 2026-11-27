import { PROCESS } from '../site'

export default function Process() {
  return (
    <section className="process light" id="process" aria-labelledby="process-title">
      <div className="wrap process__grid">
        <div className="process__side">
          <p className="eyebrow">
            <span className="dot" /> How we start
          </p>
          <h2 id="process-title" className="sec-title sec-title--dark">
            From hello to <em>live</em> in four steps.
          </h2>
          <p className="sec-lede sec-lede--dark">No lock-in to begin, no jargon along the way, and a written quote before any work starts.</p>
        </div>
        <ol className="steps">
          {PROCESS.map((p, i) => (
            <li className="step" key={p.title} data-step>
              <span className="step__num">0{i + 1}</span>
              <div>
                <h3 className="step__title">{p.title}</h3>
                <p className="step__text">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
