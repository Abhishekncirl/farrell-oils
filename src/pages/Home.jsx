import { Link } from 'react-router-dom';
import { site } from '../config/site.js';
import { useContact } from '../context/ContactContext.jsx';
import Seo from '../components/Seo.jsx';
import Wave from '../components/Wave.jsx';
import ProductCard from '../components/ProductCard.jsx';
import CTASection from '../components/CTASection.jsx';
import DeliveryMap from '../components/DeliveryMap.jsx';
import { CheckIcon, DropIcon, PhoneIcon } from '../components/icons.jsx';

export default function Home() {
  const contact = useContact();
  return (
    <>
      <Seo path="/" />

      {/* Hero: headline, then the tanker as the product shot */}
      <section aria-labelledby="hero-heading" className="hero-sky relative overflow-hidden">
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
            <a href={contact.phoneHref} className="btn btn-secondary">
              <PhoneIcon className="h-5 w-5" />
              Call {contact.phone}
            </a>
          </div>
        </div>

        <div className="container-page mt-10 sm:mt-14">
          <img
            src={`${import.meta.env.BASE_URL}hero-tanker.webp`}
            srcSet={`${import.meta.env.BASE_URL}hero-tanker-900.webp 900w, ${import.meta.env.BASE_URL}hero-tanker.webp 1760w`}
            sizes="(min-width: 1152px) 1088px, 100vw"
            width="1760"
            height="880"
            fetchPriority="high"
            alt="Farrell Oils fuel tanker in blue and white Farrell Oils livery"
            className="hero-image h-auto w-full rounded-3xl shadow-xl shadow-brand-blue/15"
          />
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
      <section aria-labelledby="story-heading" className="container-page py-16 text-center">
        <span aria-hidden="true" className="mx-auto block h-1 w-14 rounded-full bg-brand-green" />
        <h2 id="story-heading" className="mt-4 text-3xl font-extrabold text-brand-blue sm:text-4xl">
          {site.copy.storyHeading}
        </h2>
        <div className="mx-auto mt-6 max-w-3xl space-y-5 text-lg leading-relaxed">
          {site.copy.story.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" aria-labelledby="products-heading" className="container-page py-16">
        <h2 id="products-heading" className="text-3xl font-extrabold text-brand-blue">
          Our products
        </h2>
        <p className="mt-2 text-lg font-semibold text-brand-green-dark">{site.copy.productsIntro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {site.products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Delivery area */}
      <section aria-labelledby="area-heading" className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 id="area-heading" className="text-3xl font-extrabold text-brand-blue">
            Delivery area
          </h2>
          <p className="mt-3 text-2xl font-bold text-brand-green-dark">{site.areaServedText}</p>
          <p className="mt-3 text-lg">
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
        <DeliveryMap className="mx-auto w-full max-w-md" />
      </section>

      {/* Why choose us */}
      <section aria-labelledby="why-heading" className="bg-brand-green-tint">
        <div className="container-page py-16">
          <h2 id="why-heading" className="text-3xl font-extrabold text-brand-blue">
            Why choose {site.name}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.copy.whyChooseUs.map((item) => (
              <li key={item.title} className="flex gap-3 rounded-2xl bg-white p-5 shadow-sm">
                <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brand-green-dark" />
                <div>
                  <h3 className="font-extrabold text-brand-blue">{item.title}</h3>
                  <p className="mt-1">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
