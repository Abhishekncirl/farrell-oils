import { useState } from 'react';
import { site } from '../config/site.js';

// Copies of the partner list on the moving track. Must be even: the track
// slides by exactly half its width, so the loop has no visible jump, and half
// the copies must be wider than the largest screens.
const COPIES = 8;

/** "Our trusted partners": logos and names scroll past in a continuous loop. */
export default function PartnersMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="partners-heading" className="overflow-hidden py-16">
      <div className="container-page text-center">
        <p data-reveal className="eyebrow">Working together</p>
        <h2 data-reveal id="partners-heading" className="section-title mt-3">
          Our trusted partners
        </h2>
      </div>

      <div className="marquee mt-10">
        <div className={`marquee-track ${paused ? 'is-paused' : ''}`}>
          {Array.from({ length: COPIES }, (_, copy) => (
            // Only the first copy is read out; the rest are visual repeats.
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="marquee-group">
              {site.partners.map(({ name, logo }, i) => (
                <li
                  key={name}
                  className="mr-5 flex h-24 shrink-0 items-center overflow-hidden rounded-2xl bg-white text-xl font-extrabold tracking-tight whitespace-nowrap text-brand-blue shadow-sm ring-1 ring-black/5 sm:text-2xl"
                >
                  {logo ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${logo.file}`}
                      alt={name}
                      width={logo.width}
                      height={logo.height}
                      className="h-full w-auto max-w-none"
                    />
                  ) : (
                    <span className="flex items-center gap-4 px-8">
                      <span
                        aria-hidden="true"
                        className={`h-8 w-1.5 rounded-full ${i % 2 ? 'bg-brand-blue' : 'bg-brand-green'}`}
                      />
                      {name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="marquee-control mt-6 text-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="rounded-full px-4 py-2 text-sm font-bold text-brand-blue hover:underline"
        >
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> scrolling partners</span>
        </button>
      </div>
    </section>
  );
}
