import { site } from '../config/site.js';

/**
 * Map of the yard for the Contact page. Uses OpenStreetMap (no tracking
 * cookies, in line with the Privacy Policy) plus a Google Maps directions link.
 * Everything points at the same pin (site.address.geo), so directions always
 * match the map even if the address text in Admin > Settings changes.
 */
export default function LocationMap() {
  const { lat, lon } = site.address.geo;
  const bbox = [lon - 0.006, lat - 0.0032, lon + 0.006, lat + 0.0032].map((n) => n.toFixed(5)).join(',');
  const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const larger = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;

  return (
    <div className="mt-6">
      <iframe
        title={`Map showing where ${site.name} is based`}
        src={embed}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="aspect-video w-full rounded-2xl border border-gray-200 shadow-sm"
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <a href={directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
        </a>
        <a
          href={larger}
          target="_blank"
          rel="noopener noreferrer"
          className="btn text-brand-blue ring-1 ring-gray-300 hover:ring-brand-blue"
        >
          View larger map<span className="sr-only"> (opens OpenStreetMap in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
