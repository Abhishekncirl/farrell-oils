import { useCallback, useEffect, useRef, useState } from 'react';

const base = import.meta.env.BASE_URL;

// Each photo keeps its own shape (no cropping); all slides share one height.
const SLIDES = [
  {
    src: 'hero-tanker.webp',
    small: 'hero-tanker-900.webp 900w',
    w: 1760,
    h: 880,
    alt: 'Side view of a Farrell Oils fuel tanker in blue and white Farrell Oils livery',
  },
  {
    src: 'hero-tanker-rear.webp',
    small: 'hero-tanker-rear-800.webp 800w',
    w: 1472,
    h: 1104,
    alt: 'Farrell Oils fuel tanker seen from the rear, with Farrell Oils branding on the tank',
  },
  {
    src: 'hero-tanker-front.webp',
    small: 'hero-tanker-front-600.webp 600w',
    w: 1024,
    h: 1024,
    alt: 'Farrell Oils fuel tanker seen from the front, with the Farrell Oils logo on the cab door',
  },
];

const AUTOPLAY_MS = 5000;

/** scrollLeft that puts a slide in the middle of the strip. */
const centreOf = (strip, slide) => slide.offsetLeft + slide.offsetWidth / 2 - strip.clientWidth / 2;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Swipeable photo strip for the home hero.
 * Native horizontal scrolling with centre scroll-snap gives real momentum and
 * edge resistance on touch devices; arrows and dots scroll to a slide.
 * Auto-advances every 5s, pauses on hover/focus, stops for good once the
 * visitor interacts, can be paused, and never runs with reduced motion.
 */
export default function HeroGallery() {
  const scroller = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);

  const slideEls = () => [...(scroller.current?.children ?? [])];

  const goTo = useCallback((i) => {
    const el = scroller.current;
    const slide = el?.children[i];
    if (!el || !slide) return;
    setActive(i); // update the dots now; the scroll listener keeps them in sync with swipes
    el.scrollTo({ left: centreOf(el, slide), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, []);

  // Start with the first photo centred.
  useEffect(() => {
    const el = scroller.current;
    if (el?.children[0]) el.scrollLeft = centreOf(el, el.children[0]);
  }, []);

  // Track which slide is in view, from the live scroll position.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let best = 0;
        let bestDist = Infinity;
        slideEls().forEach((s, i) => {
          const d = Math.abs(centreOf(el, s) - el.scrollLeft);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Auto-advance, paused while hovered/focused or when the tab is hidden.
  useEffect(() => {
    if (!playing || hovered) return undefined;
    const id = setInterval(() => {
      if (document.hidden) return;
      setActive((i) => {
        const next = (i + 1) % SLIDES.length;
        queueMicrotask(() => goTo(next));
        return next;
      });
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, hovered, goTo]);

  // Any direct interaction hands control to the visitor.
  const stopAutoplay = () => setPlaying(false);

  return (
    <section aria-roledescription="carousel" aria-label="Farrell Oils tanker photos" className="hero-gallery relative">
      <ul
        ref={scroller}
        tabIndex={0}
        className="hero-strip"
        onPointerDown={stopAutoplay}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && stopAutoplay()}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        {SLIDES.map((s, i) => (
          <li
            key={s.src}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}`}
            className="hero-slide"
            style={{ aspectRatio: `${s.w} / ${s.h}` }}
          >
            <img
              src={`${base}${s.src}`}
              srcSet={`${base}${s.small}, ${base}${s.src} ${s.w}w`}
              // Slide height is min(440px, ~50vw), so width = height x aspect ratio.
              sizes={`(min-width: 912px) ${Math.round((440 * s.w) / s.h)}px, ${Math.round((50 * s.w) / s.h)}vw`}
              width={s.w}
              height={s.h}
              alt={s.alt}
              draggable="false"
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              className="h-full w-full rounded-3xl object-cover shadow-xl shadow-brand-blue/15"
            />
          </li>
        ))}
      </ul>

      {/* Controls */}
      <div className="container-page mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            stopAutoplay();
            goTo(Math.max(0, active - 1));
          }}
          disabled={active === 0}
          aria-label="Previous photo"
          className="gallery-btn"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => {
                stopAutoplay();
                goTo(i);
              }}
              aria-label={`Show photo ${i + 1} of ${SLIDES.length}`}
              aria-current={i === active ? 'true' : undefined}
              className={`gallery-dot ${i === active ? 'is-active' : ''}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            stopAutoplay();
            goTo(Math.min(SLIDES.length - 1, active + 1));
          }}
          disabled={active === SLIDES.length - 1}
          aria-label="Next photo"
          className="gallery-btn"
        >
          <span aria-hidden="true">›</span>
        </button>
        {!prefersReducedMotion() && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="gallery-btn ml-2 text-sm"
          >
            <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
          </button>
        )}
      </div>
    </section>
  );
}
