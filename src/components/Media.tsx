import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Real photography and footage (sources and licences in MEDIA_CREDITS.md).
 * Photos ship as AVIF + WebP at two widths; each clip ships with a WebP poster.
 */
const FILES = import.meta.glob<string>('../assets/media/*', { eager: true, query: '?url', import: 'default' })
const file = (name: string) => FILES[`../assets/media/${name}`]

const PHOTOS = {
  'service-ads': [720, 1080],
  'service-tiktok': [720, 1080],
  'bento-iphones': [560, 880],
  'bento-chat': [560, 880],
  'bento-reports': [560, 880],
  'compare-without': [960, 1600],
  'compare-with': [960, 1600],
  'story-phone': [400, 720],
} as const

export type PhotoName = keyof typeof PHOTOS
export type ClipName =
  | 'x-hero'
  | 'x-skyline'
  | 'x-calling'
  | 'x-calling2'
  | 'x-code'
  | 'x-code2'
  | 'x-packing'
  | 'service-ebay'
  | 'service-calling'

const srcSet = (name: PhotoName, ext: string) =>
  PHOTOS[name].map((w) => `${file(`${name}-${w}.${ext}`)} ${w}w`).join(', ')

export function Photo({
  name,
  sizes,
  alt = '',
  className = '',
  eager,
}: {
  name: PhotoName
  sizes: string
  alt?: string
  className?: string
  eager?: boolean
}) {
  const widths = PHOTOS[name]
  const largest = widths[widths.length - 1]
  return (
    <picture className={`media ${className}`}>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, 'webp')} sizes={sizes} />
      <img src={file(`${name}-${largest}.webp`)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  )
}

function posterFor(name: ClipName) {
  return file(`${name}-poster.webp`) ?? file(`${name}-poster-1080.webp`)
}

/**
 * Muted looping clip. It only downloads and plays while near the screen (unless `eager`),
 * and visitors who prefer reduced motion get the still poster.
 */
export function Clip({ name, className = '', eager }: { name: ClipName; className?: string; eager?: boolean }) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute('src')) video.src = file(`${name}.mp4`)
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [name, reduced])

  if (reduced) {
    return <img className={`media ${className}`} src={posterFor(name)} alt="" loading={eager ? 'eager' : 'lazy'} />
  }

  return (
    <video
      ref={ref}
      className={`media ${className}`}
      poster={posterFor(name)}
      muted
      loop
      playsInline
      autoPlay={eager}
      src={eager ? file(`${name}.mp4`) : undefined}
      preload={eager ? 'auto' : 'none'}
      aria-hidden
      disablePictureInPicture
    />
  )
}
