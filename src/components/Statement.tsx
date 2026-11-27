/** Scroll-scrubbed manifesto: each word lights up as it passes the middle of the screen */
const TEXT =
  'For fifteen years we ran our own iPhone store business in the USA. We learned what American buyers trust, what a listing needs to rank, and what every advertising dollar has to earn back. ~Now we run that playbook for you.'

export default function Statement() {
  const [plain, accent] = TEXT.split('~')
  const words = (s: string) => s.trim().split(/\s+/)
  return (
    <section className="statement" aria-label="Who we are">
      <div className="wrap">
        <p className="eyebrow eyebrow--dim">
          <span className="dot" /> Why Starsolutions
        </p>
        <p className="statement__text" data-words>
          {words(plain).map((w, i) => (
            <span className="w" key={`a${i}`}>
              {w}{' '}
            </span>
          ))}
          {words(accent).map((w, i) => (
            <span className="w w--accent" key={`b${i}`}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
