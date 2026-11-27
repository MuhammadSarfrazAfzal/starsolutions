import { useEffect, useRef, useState } from 'react'
import clip from '../assets/media/brand-logo-end.mp4'
import poster from '../assets/media/brand-logo-end-poster.webp'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Footer signature: the logo film plays once when it scrolls into view and rests on the
 * finished logo. Visitors can replay it, with sound if they like.
 */
export default function BrandOutro() {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = usePrefersReducedMotion()
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    let played = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played) {
          played = true
          v.play().catch(() => {})
        }
      },
      { threshold: 0.6 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  const replay = (withSound: boolean) => {
    const v = ref.current
    if (!v) return
    v.muted = !withSound
    setMuted(!withSound)
    v.currentTime = 0
    v.play().catch(() => {})
  }

  return (
    <div className="outro">
      <video
        ref={ref}
        className="outro__video"
        src={clip}
        poster={poster}
        muted={muted}
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        aria-label="Star Solutions logo animation"
        disablePictureInPicture
      />
      <div className={`outro__controls ${playing ? 'is-playing' : ''}`}>
        <button type="button" className="outro__btn" onClick={() => replay(false)}>
          ↻ Replay
        </button>
        <button type="button" className="outro__btn" onClick={() => replay(true)} aria-label="Replay with sound">
          {muted ? '♪ Play with sound' : '♪ Sound on'}
        </button>
      </div>
    </div>
  )
}
