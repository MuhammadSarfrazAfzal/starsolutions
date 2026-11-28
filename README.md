# Starsolutions — company website (React)

One-page website for **Starsolutions**, Jhelum: cold calling, software development,
Google & Facebook ads, TikTok Shop and eBay store management, backed by 15 years of
running our own iPhone store business in the USA.

React + TypeScript + Vite. The 2026 redesign is built around one idea: **a growth team in
Jhelum that works on its US clients' clock**. Dark, cinematic look (ink + bone + the
Starsolutions blue), Inter Tight with Instrument Serif italics, real Pexels footage and
photos only (see `MEDIA_CREDITS.md`), live New York / Jhelum clocks, GSAP + Lenis motion,
and WhatsApp click-to-chat everywhere.

## Contact details

- WhatsApp: +92 334 2221063 (https://wa.me/923342221063)
- Email: info@starsolutions.com
- Address: Near Opera Cinema (back side), Star Plaza, City Housing Society, Jhelum

All of them live in `src/site.ts`; every link on the page reads from there.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Structure

```
src/
  site.ts                 contact details and all page copy + link helpers
  index.css               design tokens, fonts, base styles, film grain
  App.css                 every section's styles
  App.tsx                 page composition
  hooks/
    useMotion.ts          Lenis smooth scroll + GSAP: hero intro, word-by-word manifesto,
                          pinned sideways "day" reel, parallax, counters, reveals
    usePrefersReducedMotion.ts
  components/
    Header.tsx            fixed header, underline links, full-screen mobile menu
    Hero.tsx              full-bleed NYC night video, headline, live NY/Jhelum clocks, channel ticker
    Clock.tsx             time-zone helpers for the live clocks
    BrandLogo.tsx         the vector Star Solutions logo (full lockup or S mark); paths in logoPaths.ts
    Loader.tsx            opening: the logo builds itself, then flies into the header (once per visit, Skip)
    MobileBar.tsx         phones: sticky WhatsApp + Call bar after the hero, hidden over the contact form
    BrandOutro.tsx        footer: large logo + "Watch the brand film" lightbox with the original logo video
    Cursor.tsx            desktop follower cursor with labels + magnetic buttons
    Statement.tsx         "Why Starsolutions" manifesto that lights up as you scroll
    RevealVideo.tsx       "Real people. Real calls." clip that grows to full screen on scroll
    ServiceIndex.tsx      big service index; pointer-following video preview, expandable rows
    Day.tsx               "One workday. Two clocks." pinned horizontal reel (stacks on mobile)
    Story.tsx             15-year story, photos, lessons, facts band
    Compare.tsx           five vendors vs one team
    Process.tsx           four steps with sticky heading
    Faq.tsx               accordion
    Finale.tsx            skyline video call to action, contact details, footer, WhatsApp button
    Brief.tsx             brief builder: pick services, add details, send as WhatsApp or email
    Media.tsx             <Photo> (AVIF/WebP) and <Clip> (lazy muted loop, poster for reduced motion)
    Icons.tsx             small inline icons
  assets/media/           photos and clips (credits in MEDIA_CREDITS.md)
public/og.jpg             social share image (1200x630)
```

## Motion and 3D

- **Hero star**: a glossy blue star (the Starsolutions mark) rendered with three.js
  (`@react-three/fiber` + `@react-three/drei`), circled by two orbit rings with
  satellites inside a drifting starfield. It follows the pointer, sways, and turns as you
  scroll. The three.js chunk loads lazily after the page is idle; a flat SVG star shows
  until it is ready and stays if WebGL is unavailable. Rendering pauses off screen.
- **Scroll animations** (GSAP ScrollTrigger + Lenis): headline words rise in, the hero
  background, starfield and star move with scroll, service cards stack and dim as the
  next one slides over, gallery columns travel up and down, the story phone turns in 3D,
  the process line fills in, the 15-year counter counts up, the footer wordmark fills,
  and a progress bar runs along the header.
- **Hover**: cards tilt toward the pointer, nav links underline, and buttons, icons and
  tiles respond.
- **Reduced motion**: with `prefers-reduced-motion: reduce` there is no smooth scrolling,
  scroll animation, marquee or looping animation, and the 3D star renders as a still image.

## Forms

There is no backend. The hero form and the contact form (name, service, message) open a
WhatsApp chat with the message already filled in. The contact form's "Send by email"
button opens an email to info@starsolutions.com with the same message.

## Notes

- Fonts: Unbounded, Montserrat, Poppins via @fontsource (self-hosted, no CDN).
- Library versions are pinned exactly in `package.json`.
