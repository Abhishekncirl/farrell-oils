import { useEffect, useRef, useState } from 'react';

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
 * Previous/next buttons sit in the bottom-right corner, and on touch screens
 * the photo can be swiped. Any manual change restarts the 5s timer.
 * Pauses while hovered and when the tab is hidden; with reduced motion it
 * only changes when the visitor asks.
 */
export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualAt, setManualAt] = useState(0); // restarts the timer after a manual change
  const swipe = useRef(null);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, manualAt]);

  const step = (dir) => {
    setActive((i) => (i + dir + SLIDES.length) % SLIDES.length);
    setManualAt(Date.now());
  };

  // Horizontal swipe on touch/pen: past 40px and more sideways than up/down.
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className="hero-slideshow relative overflow-hidden rounded-3xl shadow-xl shadow-brand-blue/15"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        swipe.current = null;
      }}
      aria-roledescription="carousel"
      aria-label="Farrell Oils tanker photos"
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

      {/* Previous / next, bottom-right corner */}
      <div className="absolute right-3 bottom-3 flex gap-2 sm:right-4 sm:bottom-4">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="hero-nav-btn">
          <Chevron dir="left" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className="hero-nav-btn">
          <Chevron dir="right" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Photo {active + 1} of {SLIDES.length}
      </p>
    </div>
  );
}

function Chevron({ dir }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
  );
}
