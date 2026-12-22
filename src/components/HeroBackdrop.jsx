/**
 * Decorative depth for the home hero: soft colour glow, a fine dot texture and
 * glossy 3D oil drops (the logo's drop shape) at different depths. Purely
 * decorative (aria-hidden). Drops drift with scroll (parallax) where the
 * browser supports scroll-driven animation; they never loop on their own.
 */
const DROPS = [
  // near (large, sharp) ... far (small, soft). depth = parallax strength.
  { id: 'd1', color: 'green', className: 'right-[6%] top-[16%] w-28 rotate-12 hidden md:block', depth: 1 },
  { id: 'd2', color: 'blue', className: 'left-[7%] top-[30%] w-20 -rotate-12 hidden md:block', depth: 0.8 },
  { id: 'd3', color: 'green', className: 'left-[4%] top-[4%] w-7 -rotate-6 blur-[1px] opacity-80 md:left-[17%] md:top-[9%] md:w-9', depth: 0.45 },
  { id: 'd4', color: 'blue', className: 'right-[5%] top-[3%] w-6 rotate-6 blur-[1.5px] opacity-70 md:right-[20%] md:top-[7%] md:w-7', depth: 0.35 },
  { id: 'd5', color: 'blue', className: 'right-[13%] top-[44%] w-12 rotate-[20deg] blur-[2px] opacity-60 hidden lg:block', depth: 0.25 },
];

export const PALETTE = {
  green: { light: '#B8E6A0', mid: '#3FA535', dark: '#1F5E1F' },
  blue: { light: '#9DB7E8', mid: '#2F55A4', dark: '#1F3B75' },
};

export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <div className="hero-dots absolute inset-0" />
      {DROPS.map((d, i) => (
        <GlossyDrop
          key={d.id}
          id={d.id}
          tone={PALETTE[d.color]}
          className={`hero-drop absolute ${d.className}`}
          style={{ '--depth': d.depth, '--enter-delay': `${150 + i * 90}ms` }}
        />
      ))}
    </div>
  );
}

/** A glass-like oil drop: shaded body, rim light and a specular highlight. */
export function GlossyDrop({ id, tone, className, style }) {
  return (
    <svg viewBox="0 0 60 84" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}-body`} x1="0.15" y1="0.05" x2="0.85" y2="0.95">
          <stop offset="0" stopColor={tone.light} />
          <stop offset="0.45" stopColor={tone.mid} />
          <stop offset="1" stopColor={tone.dark} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.62" cy="0.7" r="0.45">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* body */}
      <path d="M30 2C30 2 4 36 4 54a26 26 0 0 0 52 0C56 36 30 2 30 2Z" fill={`url(#${id}-body)`} />
      {/* inner light bouncing off the lower body */}
      <path d="M30 2C30 2 4 36 4 54a26 26 0 0 0 52 0C56 36 30 2 30 2Z" fill={`url(#${id}-glow)`} />
      {/* rim light */}
      <path d="M30 2C30 2 4 36 4 54a26 26 0 0 0 52 0C56 36 30 2 30 2Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
      {/* specular highlight */}
      <path d="M21 30c-5 8-8 15-8 22 0 3 1 5 3 5s3-3 3-7c0-6 2-12 5-17 1-2 0-4-1-4s-1 0-2 1Z" fill={`url(#${id}-shine)`} />
      <ellipse cx="39" cy="66" rx="4" ry="2.2" fill="#FFFFFF" fillOpacity="0.35" transform="rotate(-30 39 66)" />
    </svg>
  );
}
