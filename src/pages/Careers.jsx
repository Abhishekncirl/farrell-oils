import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { site } from '../config/site.js';
import { useContact } from '../context/ContactContext.jsx';
import { isFirebaseConfigured } from '../lib/firebase.js';
import { SCHEMA_EMPLOYMENT_TYPE, formatClosingDate, listOpenVacancies } from '../lib/vacancies.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import JobDescription from '../components/JobDescription.jsx';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '../components/icons.jsx';

export default function Careers() {
  const contact = useContact();
  const [vacancies, setVacancies] = useState([]);
  const [state, setState] = useState(isFirebaseConfigured ? 'loading' : 'ready'); // loading | ready | error

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    listOpenVacancies()
      .then((list) => {
        setVacancies(list);
        setState('ready');
      })
      .catch((err) => {
        console.error(err);
        setState('error');
      });
  }, []);

  const applyHref = (v) =>
    `mailto:${contact.email}?subject=${encodeURIComponent(`Job application: ${v.title}`)}&body=${encodeURIComponent(
      `Hello,\n\nI would like to apply for the ${v.title} position. My CV is attached.\n\nName:\nPhone:\n`,
    )}`;

  return (
    <>
      <Seo path="/careers" />
      <JobPostingData vacancies={vacancies} contact={contact} />
      <PageHeader title="Careers" intro={site.copy.careersIntro} />

      <div className="container-page py-14">
        <h2 className="text-2xl font-extrabold text-brand-blue">Current vacancies</h2>

        {state === 'loading' && (
          <p role="status" className="mt-6">
            Loading vacancies…
          </p>
        )}

        {state === 'error' && (
          <p className="mt-6 rounded-xl bg-white p-6 ring-1 ring-gray-200">
            We couldn&apos;t load our vacancies just now. Please try again later, or email{' '}
            <a href={`mailto:${contact.email}`} className="font-bold text-brand-blue underline">
              {contact.email}
            </a>
            .
          </p>
        )}

        {state === 'ready' && vacancies.length === 0 && (
          <div className="mt-6 rounded-2xl bg-brand-green-tint p-6">
            <p className="text-lg font-bold text-brand-green-deep">There are no open vacancies at the moment.</p>
            <p className="mt-2">
              We&apos;re always happy to hear from good people. Send your CV to{' '}
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent('CV for future vacancies')}`}
                className="font-bold text-brand-blue underline"
              >
                {contact.email}
              </a>{' '}
              and we&apos;ll keep it on file for future roles.
            </p>
          </div>
        )}

        {vacancies.length > 0 && (
          <ul className="mt-6 space-y-4">
            {vacancies.map((v) => (
              <li key={v.id} id={`job-${v.id}`} className="scroll-mt-40 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                <h3 className="text-xl font-extrabold text-brand-blue">{v.title}</h3>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-700">
                  {v.location && (
                    <li className="inline-flex items-center gap-1.5">
                      <MapPinIcon className="h-4 w-4 text-brand-green-dark" />
                      {v.location}
                    </li>
                  )}
                  <li className="inline-flex items-center gap-1.5">
                    <span className="rounded-full bg-brand-green-tint px-2.5 py-0.5 font-bold text-brand-green-deep">
                      {v.employmentType}
                    </span>
                  </li>
                  {v.closingDate && (
                    <li className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-4 w-4 text-brand-green-dark" />
                      Closing date: {formatClosingDate(v.closingDate)}
                    </li>
                  )}
                </ul>
                {v.summary && <p className="mt-3 text-lg">{v.summary}</p>}

                {v.description && (
                  <details className="accordion group mt-4">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-bold text-brand-blue [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">Read full job description</span>
                      <span className="hidden group-open:inline">Hide job description</span>
                      <span aria-hidden="true" className="transition-transform duration-200 group-open:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <JobDescription text={v.description} className="mt-3" />
                  </details>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={applyHref(v)} className="btn btn-primary">
                    <MailIcon className="h-5 w-5" />
                    Apply by email
                  </a>
                  <a href={contact.phoneHref} className="btn btn-secondary">
                    <PhoneIcon className="h-5 w-5" />
                    {contact.phone}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-8 text-sm text-gray-700">
          To apply, email your CV to {contact.email} with the job title in the subject line. We use the details you send
          only to consider your application; see our{' '}
          <Link to="/privacy" className="font-bold text-brand-blue underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </>
  );
}

/** schema.org JobPosting data so open roles can appear in Google's job search. */
function JobPostingData({ vacancies, contact }) {
  if (!vacancies.length) return null;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html = (v) =>
    [v.summary, ...v.description.split(/\n\s*\n/)]
      .filter(Boolean)
      .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
      .join('');
  const data = vacancies.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: v.title,
    description: html(v),
    datePosted: (v.createdAt ?? new Date()).toISOString().slice(0, 10),
    ...(v.closingDate && { validThrough: `${v.closingDate}T23:59:59` }),
    employmentType: SCHEMA_EMPLOYMENT_TYPE[v.employmentType] ?? 'OTHER',
    hiringOrganization: {
      '@type': 'Organization',
      name: site.name,
      sameAs: `${site.url}/`,
      logo: `${site.url}${site.images.logo}`,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: [contact.building, contact.street].filter(Boolean).join(', '),
        addressLocality: contact.locality,
        addressRegion: contact.region,
        postalCode: contact.eircode || undefined,
        addressCountry: site.address.countryCode,
      },
    },
  }));
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}
