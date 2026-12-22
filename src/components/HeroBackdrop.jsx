/** Decorative depth for the home hero: soft brand glow and a fine dot texture. */
export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <div className="hero-dots absolute inset-0" />
    </div>
  );
}
