/**
 * Opening: the Star Solutions logo film (about 4 s, ending in black) plays once per visit,
 * then the page fades in. useMotion drives it; reduced-motion visitors never see it.
 */
export default function Loader() {
  return (
    <div className="loader" data-loader aria-hidden>
      <video className="loader__video" data-loader-video muted playsInline preload="auto" disablePictureInPicture />
      <button type="button" className="loader__skip" data-loader-skip tabIndex={-1}>
        Skip intro
      </button>
    </div>
  )
}
