import { Clip } from './Media'

/**
 * A small framed clip that grows to fill the screen as you scroll,
 * while the two halves of the line slide apart around it.
 */
export default function RevealVideo() {
  return (
    <section className="rv" aria-label="Real people, real calls">
      <div className="rv__pin" data-rv-pin>
        <h2 className="rv__line rv__line--l" data-rv-left>
          Real people.
        </h2>
        <div className="rv__frame" data-rv-frame>
          <Clip name="service-calling" />
          <div className="rv__shade" data-rv-shade />
          <p className="rv__caption" data-rv-caption>
            Every call is made by a trained person who has read your brief, practised your script and knows when to
            hand a hot prospect to your team.
          </p>
        </div>
        <h2 className="rv__line rv__line--r" data-rv-right>
          <em>Real</em> calls.
        </h2>
      </div>
    </section>
  )
}
