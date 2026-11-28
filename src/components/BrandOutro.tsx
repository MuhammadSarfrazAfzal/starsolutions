import { useEffect, useRef, useState } from 'react'
import film from '../assets/media/brand-logo.mp4'
import BrandLogo from './BrandLogo'

/**
 * Footer signature: the full logo, large, with a button that opens the original
 * Star Solutions logo film (with sound) in a lightbox.
 */
export default function BrandOutro() {
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <div className="outro">
      <BrandLogo className="outro__logo" />
      <button type="button" className="outro__film" onClick={() => setOpen(true)} data-cursor="Play">
        <span className="outro__play" aria-hidden>
          ▶
        </span>
        Watch the brand film
      </button>

      <dialog ref={dialog} className="film" onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        {open && <video src={film} controls autoPlay playsInline className="film__video" />}
        <button type="button" className="film__close" onClick={() => setOpen(false)}>
          Close
        </button>
      </dialog>
    </div>
  )
}
