/**
 * Scroll reveal: elements with `data-reveal` fade and rise into place the
 * first time they scroll into view. Stagger with style="--reveal-delay: 80ms".
 *
 * Progressive: the hidden starting state only applies once <html> has the
 * `js-reveal` class, which is added only when IntersectionObserver exists and
 * the visitor hasn't asked for reduced motion. Otherwise everything is simply
 * visible.
 */
const revealSupported = () =>
  'IntersectionObserver' in window && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Call before the first render so revealable content never flashes visible first. */
export function enableReveal() {
  if (revealSupported()) document.documentElement.classList.add('js-reveal');
}

export function startReveal(root) {
  if (!revealSupported() || !root) return () => {};

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  const scan = () => root.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el));
  scan();
  // Pages and async content (e.g. vacancies) render later: watch for new nodes.
  const mo = new MutationObserver(scan);
  mo.observe(root, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
  };
}
