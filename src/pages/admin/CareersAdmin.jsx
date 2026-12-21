import { useCallback, useEffect, useState } from 'react';
import { site } from '../../config/site.js';
import {
  EMPLOYMENT_TYPES,
  createVacancy,
  deleteVacancy,
  formatClosingDate,
  isOpen,
  listAllVacancies,
  updateVacancy,
} from '../../lib/vacancies.js';
import { formatDate } from '../../lib/enquiries.js';
import { inputClass } from '../../components/form.jsx';
import JobDescription from '../../components/JobDescription.jsx';

const card = 'rounded-xl bg-white p-6 ring-1 ring-gray-200';

const emptyVacancy = () => ({
  title: '',
  location: `${site.address.locality}, ${site.address.region}`,
  employmentType: 'Full-time',
  summary: '',
  description: '',
  closingDate: '',
  published: false,
});

const saveErrorText = (err) =>
  err?.code === 'permission-denied'
    ? 'Not saved: permission denied. Make sure this account is on the admin list.'
    : 'Not saved. Please try again.';

/** Admin > Careers: add, edit, publish/unpublish and delete job vacancies. */
export default function CareersAdmin() {
  const [vacancies, setVacancies] = useState([]);
  const [state, setState] = useState('loading'); // loading | ready | denied | error
  const [editing, setEditing] = useState(null); // null | 'new' | vacancy id
  const [message, setMessage] = useState({ text: '', ok: true });

  const load = useCallback(async () => {
    try {
      setVacancies(await listAllVacancies());
      setState('ready');
    } catch (err) {
      console.error(err);
      setState(err?.code === 'permission-denied' ? 'denied' : 'error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (fn, successText) => {
    try {
      await fn();
      setMessage({ text: successText, ok: true });
      await load();
      return true;
    } catch (err) {
      console.error(err);
      setMessage({ text: saveErrorText(err), ok: false });
      return false;
    }
  };

  const onSave = async (draft) => {
    const ok = await run(
      () => (editing === 'new' ? createVacancy(draft) : updateVacancy(editing, draft)),
      draft.published ? `"${draft.title}" saved and published.` : `"${draft.title}" saved as a draft.`,
    );
    if (ok) setEditing(null);
  };

  const togglePublished = (v) =>
    run(() => updateVacancy(v.id, { ...v, published: !v.published }), v.published ? `"${v.title}" is now hidden from the website.` : `"${v.title}" is now live on the website.`);

  const onDelete = (v) => {
    if (!window.confirm(`Delete the vacancy "${v.title}"? This cannot be undone.`)) return;
    run(() => deleteVacancy(v.id), `"${v.title}" deleted.`);
  };

  if (state === 'loading') return <p role="status">Loading vacancies…</p>;
  if (state !== 'ready') {
    return (
      <div className={`${card} max-w-lg`}>
        <h1 className="text-xl font-extrabold text-brand-blue">Could not load vacancies</h1>
        <p className="mt-2">
          {state === 'denied'
            ? 'Permission denied. Make sure this account is on the admin list and the latest firestore.rules are published.'
            : 'Check your connection and refresh the page.'}
        </p>
      </div>
    );
  }

  const current = editing && editing !== 'new' ? vacancies.find((v) => v.id === editing) : null;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-blue">Careers</h1>
          <p className="mt-1 text-sm text-gray-700">
            Published, open vacancies appear on the website&apos;s{' '}
            <a href={`${import.meta.env.BASE_URL}careers`} target="_blank" rel="noreferrer" className="font-bold text-brand-blue underline">
              Careers page
            </a>
            . Drafts and vacancies past their closing date are hidden.
          </p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={() => {
              setEditing('new');
              setMessage({ text: '', ok: true });
            }}
            className="btn btn-secondary"
          >
            + New vacancy
          </button>
        )}
      </div>

      <p role="status" className={`mt-4 font-semibold ${message.ok ? 'text-brand-green-deep' : 'text-red-700'}`}>
        {message.text}
      </p>

      {editing && (
        <VacancyForm
          key={editing}
          initial={current ?? emptyVacancy()}
          isNew={editing === 'new'}
          onCancel={() => setEditing(null)}
          onSave={onSave}
        />
      )}

      {!editing &&
        (vacancies.length === 0 ? (
          <p className={`${card} mt-4 text-center text-gray-700`}>
            No vacancies yet. Click <strong>+ New vacancy</strong> to post your first job.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {vacancies.map((v) => {
              const status = !v.published ? 'Draft' : isOpen(v) ? 'Live' : 'Closed';
              const badge =
                status === 'Live'
                  ? 'bg-brand-green-tint text-brand-green-deep'
                  : status === 'Draft'
                    ? 'bg-gray-100 text-gray-700'
                    : 'bg-red-50 text-red-800';
              return (
                <li key={v.id} className={`${card} flex flex-wrap items-center gap-3`}>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold">
                      {v.title}
                      <span className={`ml-2 rounded-full px-2.5 py-0.5 text-xs font-bold ${badge}`}>{status}</span>
                    </p>
                    <p className="text-sm text-gray-700">
                      {[v.employmentType, v.location, v.closingDate && `Closes ${formatClosingDate(v.closingDate)}`]
                        .filter(Boolean)
                        .join(' · ')}
                      {v.updatedAt && ` · Updated ${formatDate(v.updatedAt)}`}
                    </p>
                  </div>
                  <button type="button" onClick={() => togglePublished(v)} className="btn min-h-9 px-4 py-1.5 text-sm ring-1 ring-gray-300">
                    {v.published ? 'Unpublish' : 'Publish'}
                    <span className="sr-only"> {v.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(v.id);
                      setMessage({ text: '', ok: true });
                    }}
                    className="btn btn-primary min-h-9 px-4 py-1.5 text-sm"
                  >
                    Edit<span className="sr-only"> {v.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(v)}
                    className="btn min-h-9 px-4 py-1.5 text-sm text-red-700 ring-1 ring-red-700 hover:bg-red-50"
                  >
                    Delete<span className="sr-only"> {v.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ))}
    </>
  );
}

function VacancyForm({ initial, isNew, onCancel, onSave }) {
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) => setV((x) => ({ ...x, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!v.title.trim()) found.title = 'Please enter a job title.';
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById('job-title')?.focus();
      return;
    }
    setBusy(true);
    await onSave(v);
    setBusy(false);
  };

  return (
    <form onSubmit={submit} noValidate className={`${card} mt-4 grid gap-6 lg:grid-cols-2`}>
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-brand-blue">{isNew ? 'New vacancy' : 'Edit vacancy'}</h2>
        <div>
          <label htmlFor="job-title" className="block font-bold">
            Job title <span aria-hidden="true">*</span>
          </label>
          <input
            id="job-title"
            value={v.title}
            onChange={set('title')}
            maxLength={120}
            placeholder="e.g. HGV Tanker Driver"
            aria-invalid={errors.title ? true : undefined}
            aria-describedby={errors.title ? 'job-title-error' : undefined}
            className={inputClass}
          />
          {errors.title && (
            <p id="job-title-error" className="mt-1 text-sm font-semibold text-red-700">
              {errors.title}
            </p>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="job-location" className="block font-bold">
              Location
            </label>
            <input id="job-location" value={v.location} onChange={set('location')} maxLength={120} className={inputClass} />
          </div>
          <div>
            <label htmlFor="job-type" className="block font-bold">
              Job type
            </label>
            <select id="job-type" value={v.employmentType} onChange={set('employmentType')} className={inputClass}>
              {EMPLOYMENT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="job-summary" className="block font-bold">
            Short summary
          </label>
          <input
            id="job-summary"
            value={v.summary}
            onChange={set('summary')}
            maxLength={300}
            placeholder="One line shown under the job title"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="job-description" className="block font-bold">
            Full job description
          </label>
          <p id="job-description-hint" className="text-sm text-gray-700">
            Leave a blank line between paragraphs. Start a line with &quot;- &quot; for a bullet point.
          </p>
          <textarea
            id="job-description"
            value={v.description}
            onChange={set('description')}
            rows={10}
            maxLength={10000}
            aria-describedby="job-description-hint"
            placeholder={'About the role...\n\nWhat you\'ll do:\n- Deliver fuel to farms and businesses\n- Keep accurate delivery records\n\nWhat we\'re looking for:\n- Full C/CE licence and ADR certificate'}
            className={inputClass}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
          <div>
            <label htmlFor="job-closing" className="block font-bold">
              Closing date <span className="font-normal text-gray-700">(optional)</span>
            </label>
            <input id="job-closing" type="date" value={v.closingDate} onChange={set('closingDate')} className={inputClass} />
          </div>
          <label className="inline-flex items-center gap-2 pb-2.5 font-bold">
            <input type="checkbox" checked={v.published} onChange={set('published')} className="h-5 w-5 accent-brand-blue" />
            Publish on the website
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={busy} className="btn btn-primary disabled:opacity-50">
            {busy ? 'Saving…' : v.published ? 'Save and publish' : 'Save as draft'}
          </button>
          <button type="button" onClick={onCancel} className="btn ring-1 ring-gray-300">
            Cancel
          </button>
        </div>
      </div>

      {/* Live preview of how the vacancy will look on the Careers page */}
      <div>
        <p className="text-sm font-bold text-gray-700">Preview</p>
        <div className="mt-2 rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-200">
          <h3 className="text-xl font-extrabold text-brand-blue">{v.title || 'Job title'}</h3>
          <p className="mt-1 text-sm text-gray-700">
            {[v.location, v.employmentType, v.closingDate && `Closing date: ${formatClosingDate(v.closingDate)}`]
              .filter(Boolean)
              .join(' · ')}
          </p>
          {v.summary && <p className="mt-3">{v.summary}</p>}
          {v.description && <JobDescription text={v.description} className="mt-3 text-sm" />}
        </div>
      </div>
    </form>
  );
}
