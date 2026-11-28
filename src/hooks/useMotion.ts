import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/** Everything motion may have hidden or covered, put back to plain visible content */
function showPlainPage() {
  try {
    ScrollTrigger.getAll().forEach((st) => st.kill(true))
  } catch {
    /* ignore */
  }
  const loader = document.querySelector<HTMLElement>('[data-loader]')
  if (loader) loader.style.display = 'none'
  document
    .querySelectorAll<HTMLElement>(
      '[data-reveal],[data-step],[data-intro],[data-intro-nav],[data-hero-media],[data-hero-content],.hero__title .line > span,[data-words] .w,.logo svg',
    )
    .forEach((el) => {
      el.style.transform = 'none'
      el.style.opacity = '1'
    })
}

/** Wrap a motion block: if it throws on some browser, fall back to the plain page instead of a blank one */
function guarded<T>(name: string, fn: () => T) {
  return () => {
    try {
      return fn()
    } catch (err) {
      console.error(`[motion:${name}] disabled`, err)
      showPlainPage()
      return undefined
    }
  }
}

/**
 * All page motion in one place. Components keep plain markup and opt in with data attributes.
 * Nothing here runs for visitors who prefer reduced motion; the page is complete without it.
 */
export function useMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, guarded('main', () => {
        // Smooth scroll on GSAP's ticker so ScrollTrigger stays in sync
        // Smooth scroll is optional: if it cannot start on some browser, native scrolling takes over
        let lenis: Lenis | null = null
        try {
          lenis = new Lenis({ lerp: 0.09, anchors: { offset: -72 } })
          lenis.on('scroll', ScrollTrigger.update)
        } catch (err) {
          console.error('smooth scroll unavailable', err)
        }
        const raf = (t: number) => lenis?.raf(t * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        // Hero intro, held until the logo film has played
        const hero = gsap
          .timeline({ paused: true, defaults: { ease: 'expo.out' } })
          .from('[data-hero-media]', { scale: 1.18, duration: 2.4 }, 0)
          .from('.hero__title .line > span', { yPercent: 115, rotate: 3, duration: 1.4, stagger: 0.12 }, 0.15)
          .from('[data-intro-nav]', { y: -20, opacity: 0, duration: 1.2 }, 0.3)
          .from('[data-intro]', { y: 26, opacity: 0, duration: 1.1, stagger: 0.09 }, 0.55)

        // Opening, once per visit: the logo builds itself, holds, then flies into the header logo
        const loader = document.querySelector<HTMLElement>('[data-loader]')
        const card = loader?.querySelector<HTMLElement>('[data-loader-card]')
        const skip = loader?.querySelector<HTMLButtonElement>('[data-loader-skip]')
        const headerLogo = document.querySelector<HTMLElement>('.logo svg')
        let seen = false
        try {
          seen = sessionStorage.getItem('ss-intro') === '1'
        } catch {
          /* storage blocked: just play it */
        }
        const introCleanup: (() => void)[] = []
        if (loader && card && headerLogo && !seen) {
          lenis?.stop()
          let done = false
          let cancelled = false
          gsap.set(card, { xPercent: -50, yPercent: -50 })
          gsap.set(headerLogo, { opacity: 0 })

          const q = (sel: string) => card.querySelector(sel)
          const build = gsap
            .timeline({ defaults: { ease: 'expo.out' } })
            .from('[data-loader-glow]', { opacity: 0, scale: 0.5, duration: 1.8 }, 0)
            .from(q('[data-logo-s]'), { scale: 0.2, rotate: -140, opacity: 0, transformOrigin: '50% 50%', duration: 1.2 }, 0.1)
            .from(q('[data-logo-tar]'), { x: -120, opacity: 0, duration: 1.1 }, 0.45)
            .from(q('[data-logo-line="l"]'), { scaleX: 0, transformOrigin: '100% 50%', duration: 0.9 }, 0.8)
            .from(q('[data-logo-line="r"]'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9 }, 0.8)
            .from(q('[data-logo-sub]'), { y: 24, opacity: 0, duration: 0.9 }, 0.85)

          const handoff = () => {
            if (done || cancelled) return
            done = true
            build.progress(1)
            try {
              sessionStorage.setItem('ss-intro', '1')
            } catch {
              /* ignore */
            }
            // where the header logo rests (the nav starts 20px high for its own entrance)
            const navY = Number(gsap.getProperty('[data-intro-nav]', 'y')) || 0
            const t = headerLogo.getBoundingClientRect()
            const r = card.getBoundingClientRect()
            gsap.set(card, { left: r.left, top: r.top, width: r.width, xPercent: 0, yPercent: 0, x: 0, y: 0 })
            lenis?.start()
            hero.play(0)
            gsap
              .timeline({ onComplete: () => void (loader.style.display = 'none') })
              .to('[data-loader-ui]', { opacity: 0, duration: 0.3 }, 0)
              .to('[data-loader-glow]', { opacity: 0, scale: 1.5, duration: 0.9, ease: 'power2.out' }, 0)
              .to(loader, { backgroundColor: 'rgba(7, 8, 10, 0)', duration: 0.9, ease: 'power2.inOut' }, 0.15)
              .to(card, { left: t.left, top: t.top - navY, width: t.width, duration: 1.1, ease: 'expo.inOut' }, 0)
              .set(headerLogo, { opacity: 1 }, 1.08)
              .set(card, { opacity: 0 }, 1.1)
          }

          const timer = gsap.delayedCall(2.4, handoff)
          skip?.addEventListener('click', handoff)
          skip?.removeAttribute('tabindex')
          introCleanup.push(() => {
            cancelled = true
            timer.kill()
            build.kill()
            skip?.removeEventListener('click', handoff)
            gsap.set(headerLogo, { opacity: 1 })
          })
        } else {
          if (loader) loader.style.display = 'none'
          hero.play(0)
        }

        // Failsafe: whatever happens above, by 7 s the opener is gone and the hero is fully visible
        const failsafe = window.setTimeout(() => {
          if (loader && loader.style.display !== 'none') loader.style.display = 'none'
          if (headerLogo) headerLogo.style.opacity = '1'
          if (hero.progress() < 1 && !hero.isActive()) hero.progress(1)
          lenis?.start()
        }, 7000)
        introCleanup.push(() => window.clearTimeout(failsafe))

        // Channel ticker: steady drift that speeds up and flips with scroll velocity
        const ticker = document.querySelector<HTMLElement>('[data-ticker]')
        if (ticker) {
          ticker.style.animation = 'none'
          const loop = gsap.to(ticker, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
          ScrollTrigger.create({
            onUpdate: (self) => {
              const v = self.getVelocity() / 300
              const boost = gsap.utils.clamp(-6, 6, v)
              gsap.to(loop, { timeScale: (self.direction === -1 ? -1 : 1) * (1 + Math.abs(boost)), duration: 0.2, overwrite: true })
              gsap.to(loop, { timeScale: self.direction === -1 ? -1 : 1, duration: 1.2, delay: 0.2 })
            },
          })
        }

        // Real people / real calls: framed clip grows to full screen, the line splits around it
        const rvPin = document.querySelector<HTMLElement>('[data-rv-pin]')
        if (rvPin) {
          gsap
            .timeline({ scrollTrigger: { trigger: rvPin, start: 'top top', end: '+=130%', pin: true, scrub: 0.6 } })
            .fromTo('[data-rv-frame]', {
                width: () => (window.innerWidth < 760 ? window.innerWidth * 0.62 : Math.min(window.innerWidth * 0.34, 460)),
                height: () => (window.innerWidth < 760 ? window.innerHeight * 0.44 : Math.min(window.innerHeight * 0.46, 420)),
                borderRadius: 24,
              }, { width: () => window.innerWidth, height: () => window.innerHeight, borderRadius: 0, ease: 'power2.inOut' }, 0)
            .to('[data-rv-left]', { xPercent: -60, opacity: 0, ease: 'power2.in' }, 0)
            .to('[data-rv-right]', { xPercent: 60, opacity: 0, ease: 'power2.in' }, 0)
            .fromTo('[data-rv-shade]', { opacity: 0 }, { opacity: 1 }, 0.5)
            .fromTo('[data-rv-caption]', { y: 40, opacity: 0 }, { y: 0, opacity: 1 }, 0.65)
        }

        // Hero on scroll: video sinks and zooms, copy lifts away
        const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('[data-hero-media]', { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: heroST })
        gsap.to('[data-hero-content]', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: heroST })

        // Manifesto words light up one by one
        gsap.to('[data-words] .w', {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: '[data-words]', start: 'top 80%', end: 'bottom 45%', scrub: true },
        })

        // Generic entrance
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        // Process steps
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
        })

        // Story photos drift at two speeds
        gsap.to('[data-parallax] img', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: '.story__media', start: 'top bottom', end: 'bottom top', scrub: true },
        })
        gsap.fromTo(
          '[data-parallax-slow]',
          { y: 120 },
          { y: -60, ease: 'none', scrollTrigger: { trigger: '.story__media', start: 'top bottom', end: 'bottom top', scrub: true } },
        )

        // 15-year counter
        const count = document.querySelector<HTMLElement>('[data-count]')
        if (count) {
          const target = Number(count.dataset.count)
          const o = { v: 0 }
          gsap.to(o, {
            v: target,
            duration: 2.2,
            ease: 'power3.out',
            onUpdate: () => (count.textContent = String(Math.round(o.v)).padStart(2, '0')),
            scrollTrigger: { trigger: count, start: 'top 85%', once: true },
          })
        }

        // Finale: skyline zooms out as it arrives
        gsap.fromTo(
          '[data-finale-media]',
          { scale: 1.25 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'top top', scrub: true } },
        )

        return () => {
          introCleanup.forEach((c) => c())
          gsap.ticker.remove(raf)
          lenis?.destroy()
        }
      }))

      // "A day with us": pin and scroll sideways on wide screens only
      mm.add(`${MOTION_OK} and (min-width: 900px)`, guarded('day', () => {
        const track = document.querySelector<HTMLElement>('[data-day-track]')
        const pin = document.querySelector<HTMLElement>('[data-day-pin]')
        if (!track || !pin) return
        const distance = () => track.scrollWidth - window.innerWidth + 64
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        gsap.fromTo(
          '[data-day-progress]',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, scrub: true },
          },
        )
      }))
    },
    { scope },
  )
}
