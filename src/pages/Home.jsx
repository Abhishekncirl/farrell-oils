import { Link } from 'react-router-dom';
import { site } from '../config/site.js';
import { useContact } from '../context/ContactContext.jsx';
import { formatPhone, telHref } from '../lib/contact.js';
import Seo from '../components/Seo.jsx';
import Wave from '../components/Wave.jsx';
import ProductCard from '../components/ProductCard.jsx';
import PartnersMarquee from '../components/PartnersMarquee.jsx';
import DeliveryMap from '../components/DeliveryMap.jsx';
import HeroSlideshow from '../components/HeroSlideshow.jsx';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import { CheckIcon, DropIcon, PhoneIcon } from '../components/icons.jsx';

export default function Home() {
  const contact = useContact();
  // Named call buttons, in the order set in site.js; skips anyone removed in Admin.
  const callReps = site.homeCallReps
    .map((first) => contact.salesReps.find((r) => r.name.trim().split(/\s+/)[0].toLowerCase() === first.toLowerCase()))
    .filter(Boolean);
  return (
    <>
      <Seo path="/" />

      {/* Hero: headline, then the tanker as the product shot */}
      <section aria-labelledby="hero-heading" className="hero-sky relative isolate overflow-hidden">
        <HeroBackdrop />
        <div className="container-page pt-12 text-center sm:pt-16">
          <p className="text-sm font-bold tracking-[0.12em] text-brand-green-dark uppercase">
            {site.name} · {contact.locality}, {contact.region}
          </p>
          <h1 id="hero-heading" className="hero-display mx-auto mt-3 max-w-4xl font-extrabold text-brand-blue-dark">
            {site.copy.heroHeading}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{site.copy.heroIntro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/get-a-quote" className="btn btn-primary">
              Get a Quote
            </Link>
            {callReps.map((r) => (
              <a key={r.name} href={telHref(r.phone)} className="btn btn-secondary">
                <PhoneIcon className="h-5 w-5" />
                {r.name.trim().split(/\s+/)[0]}: {formatPhone(r.phone)}
              </a>
            ))}
            {callReps.length === 0 && (
              <a href={contact.phoneHref} className="btn btn-secondary">
                <PhoneIcon className="h-5 w-5" />
                Call {contact.phone}
              </a>
            )}
          </div>
        </div>

        <div className="container-page mt-10 sm:mt-14">
          <HeroSlideshow />
        </div>

        <div className="container-page mt-8">
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Our products">
            {site.products.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/products/${p.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-blue shadow-sm ring-1 ring-gray-200 transition-colors hover:ring-brand-blue"
                >
                  <DropIcon className={`h-4 w-3 ${p.accent === 'blue' ? 'text-brand-blue' : 'text-brand-green'}`} />
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-sm font-semibold text-gray-700">{site.copy.productsIntro}</p>
        </div>

        <Wave className="mt-10" />
      </section>

      {/* Our story */}
      <section aria-labelledby="story-heading" className="container-page py-20 text-center">
        <p data-reveal className="eyebrow">Who we are</p>
        <h2 data-reveal id="story-heading" className="section-title mt-3">
          {site.copy.storyHeading}
        </h2>
        <div data-reveal className="mx-auto mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-ink/85">
          {site.copy.story.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" aria-labelledby="products-heading" className="container-page py-16">
        <p data-reveal className="eyebrow">What we supply</p>
        <h2 data-reveal id="products-heading" className="section-title mt-3">
          Our products
        </h2>
        <p data-reveal className="mt-3 text-lg text-ink/80">
          {site.copy.productsIntro}
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {site.products.map((p, i) => (
            <div key={p.slug} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }} className="flex">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Delivery area */}
      <section aria-labelledby="area-heading" className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow">Where we deliver</p>
          <h2 id="area-heading" className="section-title mt-3">
            Delivery area
          </h2>
          <p className="mt-4 text-2xl font-bold tracking-tight text-brand-green-dark">{site.areaServedText}</p>
          <p className="mt-3 text-lg text-ink/80">
            From our base in {contact.locality}, {contact.region}, we deliver to farms and businesses across the
            country.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/get-a-quote" className="btn btn-primary">
              Get a Quote
            </Link>
            <a href={contact.phoneHref} className="btn btn-secondary">
              <PhoneIcon className="h-5 w-5" />
              {contact.phone}
            </a>
          </div>
        </div>
        <div data-reveal style={{ '--reveal-delay': '120ms' }}>
          <DeliveryMap className="mx-auto w-full max-w-md" />
        </div>
      </section>

      {/* Why choose us */}
      <section aria-labelledby="why-heading" className="bg-brand-green-tint/75">
        <div className="container-page py-20">
          <p data-reveal className="eyebrow">Our promise</p>
          <h2 data-reveal id="why-heading" className="section-title mt-3">
            Why choose {site.name}
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.copy.whyChooseUs.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                style={{ '--reveal-delay': `${i * 70}ms` }}
                className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green-tint">
                  <CheckIcon className="h-5 w-5 text-brand-green-dark" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-brand-blue">{item.title}</h3>
                  <p className="mt-1 text-ink/80">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PartnersMarquee />
    </>
  );
}
