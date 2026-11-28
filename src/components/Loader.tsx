import BrandLogo from './BrandLogo'

/**
 * Opening: the Star Solutions logo builds itself on the dark page (the S spins in, "tar"
 * slides out of it, SOLUTIONS and its rules draw in), then flies into the header logo.
 * useMotion drives it, once per visit; reduced-motion visitors never see it.
 */
export default function Loader() {
  return (
    <div className="loader" data-loader aria-hidden>
      <div className="loader__glow" data-loader-glow />
      <div className="loader__logo" data-loader-card>
        <BrandLogo title="" />
      </div>
      <button type="button" className="loader__skip" data-loader-skip data-loader-ui tabIndex={-1}>
        Skip intro
      </button>
    </div>
  )
}
