import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../config/site.js';
import { MapPinIcon } from './icons.jsx';

/**
 * Google map of the yard for the Contact page.
 *
 * Google Maps sets cookies when it loads, so the map only loads after the
 * visitor clicks "Show Google Map" (consent, as the Privacy Policy explains).
 * Keyless Google embed: no API key or Google Cloud billing needed.
 * Directions and the larger map point at the same pin (site.address.geo).
 */
export default function LocationMap() {
  const [show, setShow] = useState(false);
  const { lat, lon } = site.address.geo;
  const { building, street, locality, region, postalCode } = site.address;
  const place = `${building}, ${street}, ${locality}, ${region}, ${postalCode}`;
  const embed = `https://maps.google.com/maps?q=${encodeURIComponent(place)}&ll=${lat},${lon}&z=16&output=embed`;
  const larger = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;

  return (
    <div className="mt-6">
      {show ? (
        <iframe
          title={`Google map showing where ${site.name} is based`}
          src={embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="aspect-video w-full rounded-2xl border border-gray-200 shadow-sm"
        />
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-brand-green-tint p-6 text-center">
          <MapPinIcon className="h-10 w-10 text-brand-green-dark" />
          <p className="font-bold text-brand-blue">{place}</p>
          <button type="button" onClick={() => setShow(true)} className="btn btn-primary">
            Show Google Map
          </button>
          <p className="max-w-sm text-xs text-gray-700">
            Loads Google Maps, which may set cookies. See our{' '}
            <Link to="/privacy" className="font-bold text-brand-blue underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-3">
        <a href={directions} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
        </a>
        <a
          href={larger}
          target="_blank"
          rel="noopener noreferrer"
          className="btn text-brand-blue ring-1 ring-gray-300 hover:ring-brand-blue"
        >
          View on Google Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
