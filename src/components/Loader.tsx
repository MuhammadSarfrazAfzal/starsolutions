import poster from '../assets/media/brand-logo-end-poster.webp'

/**
 * Opening: the Star Solutions logo film plays in a framed card on the dark page,
 * then the card flies into the header logo while the page fades in.
 * useMotion drives it, once per visit; reduced-motion visitors never see it.
 */
export default function Loader() {
  return (
    <div className="loader" data-loader aria-hidden>
      <div className="loader__glow" data-loader-glow />
      <div className="loader__card" data-loader-card>
        <video className="loader__video" data-loader-video poster={poster} muted playsInline preload="auto" disablePictureInPicture />
      </div>
      <div className="loader__progress" data-loader-ui>
        <span data-loader-progress />
      </div>
      <button type="button" className="loader__skip" data-loader-skip data-loader-ui tabIndex={-1}>
        Skip intro
      </button>
    </div>
  )
}
