import { Link } from 'react-router-dom';
import { DropIcon } from './icons.jsx';

/** Product card; the whole card is clickable (the link stretches over it). */
export default function ProductCard({ product }) {
  const iconColour = product.accent === 'blue' ? 'text-brand-blue' : 'text-brand-green';
  return (
    <article className="product-card group relative flex w-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue-tint transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <DropIcon className={`h-7 w-5 ${iconColour}`} />
      </span>
      <h3 className="mt-5 text-xl font-extrabold tracking-tight text-brand-blue">{product.name}</h3>
      {product.brand && <p className="text-sm font-bold text-brand-green-dark">{product.brand}</p>}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/80">{product.short}</p>
      <Link
        to={`/products/${product.slug}`}
        className="mt-5 inline-flex items-center gap-1 font-bold text-brand-blue after:absolute after:inset-0 after:rounded-2xl after:content-['']"
      >
        Read more<span className="sr-only"> about {product.name}</span>
        <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none">
          &rarr;
        </span>
      </Link>
    </article>
  );
}
