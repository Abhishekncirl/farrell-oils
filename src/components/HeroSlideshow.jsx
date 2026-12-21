import { useEffect, useState } from 'react';

const base = import.meta.env.BASE_URL;

// One photo fills the frame at a time. `position` keeps the logo and wheels in
// view when a taller photo is trimmed to the wide frame.
const SLIDES = [
  {
    src: 'hero-tanker.webp',
    srcSet: 'hero-tanker-900.webp 900w, hero-tanker.webp 1760w',
    position: 'center',
    alt: 'Side view of a Farrell Oils fuel tanker in blue and white Farrell Oils livery',
  },
  {
    src: 'hero-tanker-rear.webp',
    srcSet: 'hero-tanker-rear-800.webp 800w, hero-tanker-rear.webp 1472w',
    position: 'center 50%',
    alt: 'Farrell Oils fuel tanker seen from the rear, with Farrell Oils branding on the tank',
  },
  {
    src: 'hero-tanker-front.webp',
    srcSet: 'hero-tanker-front-600.webp 600w, hero-tanker-front.webp 1024w',
    position: 'center 65%',
    alt: 'Farrell Oils fuel tanker seen from the front, with the Farrell Oils logo on the cab door',
  },
];

const INTERVAL_MS = 5000;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Home hero slideshow: one photo at a time, cross-fading to the next every 5s.
 * Pauses while hovered or focused and when the tab is hidden; with reduced
 * motion it stays on the first photo.
 */
export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      className="hero-slideshow relative overflow-hidden rounded-3xl shadow-xl shadow-brand-blue/15"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={`${base}${s.src}`}
          srcSet={s.srcSet
            .split(', ')
            .map((part) => `${base}${part}`)
            .join(', ')}
          sizes="(min-width: 1152px) 1088px, 100vw"
          alt={s.alt}
          aria-hidden={i === active ? undefined : 'true'}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          draggable="false"
          style={{ objectPosition: s.position }}
          className={`hero-slide-img ${i === active ? 'is-active' : ''}`}
        />
      ))}
    </div>
  );
}
