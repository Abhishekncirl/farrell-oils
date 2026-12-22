import { GlossyDrop, PALETTE } from './HeroBackdrop.jsx';

/**
 * Site-wide decorative background, behind every page: a fixed layer of soft
 * brand glow and fine dot texture, plus glossy oil drops placed down the page
 * edges (so they never sit behind body text). Purely decorative.
 */
const DROPS = [
  { id: 's1', color: 'blue', className: 'left-[2%] top-[22%] w-16 -rotate-12 hidden xl:block', depth: 0.6 },
  { id: 's2', color: 'green', className: 'right-[2%] top-[34%] w-20 rotate-12 hidden lg:block', depth: 0.9 },
  { id: 's3', color: 'green', className: 'left-[3%] top-[48%] w-10 rotate-6 blur-[1.5px] opacity-70 hidden lg:block', depth: 0.35 },
  { id: 's4', color: 'blue', className: 'right-[3%] top-[60%] w-14 -rotate-6 hidden xl:block', depth: 0.7 },
  { id: 's5', color: 'blue', className: 'left-[2%] top-[72%] w-20 rotate-[18deg] blur-[1px] opacity-80 hidden lg:block', depth: 0.5 },
  { id: 's6', color: 'green', className: 'right-[2%] top-[82%] w-10 -rotate-12 blur-[2px] opacity-60 hidden lg:block', depth: 0.3 },
  // small edge accents on phones and tablets
  { id: 's7', color: 'green', className: '-right-2 top-[40%] w-8 rotate-12 opacity-70 lg:hidden', depth: 0.4 },
  { id: 's8', color: 'blue', className: '-left-2 top-[66%] w-7 -rotate-12 opacity-60 lg:hidden', depth: 0.3 },
];

export default function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div className="site-backdrop fixed inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {DROPS.map((d) => (
          <GlossyDrop
            key={d.id}
            id={d.id}
            tone={PALETTE[d.color]}
            className={`site-drop absolute ${d.className}`}
            style={{ '--depth': d.depth }}
          />
        ))}
      </div>
    </div>
  );
}
