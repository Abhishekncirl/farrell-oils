/**
 * Job vacancies, stored in the Firestore `vacancies` collection.
 * Staff manage them in Admin > Careers; the public Careers page shows the ones
 * that are published and not past their closing date.
 * Shape must match isValidVacancy() in firestore.rules.
 */
import { getDb } from './firebase.js';

export const VACANCIES = 'vacancies';

export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Seasonal'];

// schema.org JobPosting employmentType values, for Google job search.
export const SCHEMA_EMPLOYMENT_TYPE = {
  'Full-time': 'FULL_TIME',
  'Part-time': 'PART_TIME',
  Contract: 'CONTRACTOR',
  Temporary: 'TEMPORARY',
  Seasonal: 'TEMPORARY',
};

const fs = () => import('firebase/firestore/lite');

const today = () => new Date().toISOString().slice(0, 10);

/** Open = no closing date, or closing date is today or later. */
export const isOpen = (v) => !v.closingDate || v.closingDate >= today();

export const formatClosingDate = (iso) =>
  iso
    ? new Intl.DateTimeFormat('en-IE', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${iso}T12:00:00`))
    : '';

function fromDoc(d) {
  const data = d.data();
  return {
    id: d.id,
    title: data.title ?? '',
    location: data.location ?? '',
    employmentType: data.employmentType ?? 'Full-time',
    summary: data.summary ?? '',
    description: data.description ?? '',
    closingDate: data.closingDate ?? '',
    published: Boolean(data.published),
    createdAt: data.createdAt?.toDate?.() ?? null,
    updatedAt: data.updatedAt?.toDate?.() ?? null,
  };
}

const newestFirst = (a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0);

/** Public: published vacancies that are still open, newest first. */
export async function listOpenVacancies() {
  const [db, { collection, getDocs, query, where }] = await Promise.all([getDb(), fs()]);
  const snap = await getDocs(query(collection(db, VACANCIES), where('published', '==', true)));
  return snap.docs.map(fromDoc).filter(isOpen).sort(newestFirst);
}

/** Admin: every vacancy, newest first. */
export async function listAllVacancies() {
  const [db, { collection, getDocs }] = await Promise.all([getDb(), fs()]);
  const snap = await getDocs(collection(db, VACANCIES));
  return snap.docs.map(fromDoc).sort(newestFirst);
}

const clean = (v) => ({
  title: v.title.trim(),
  location: v.location.trim(),
  employmentType: v.employmentType,
  summary: v.summary.trim(),
  description: v.description.trim(),
  closingDate: v.closingDate || '',
  published: Boolean(v.published),
});

export async function createVacancy(v) {
  const [db, { addDoc, collection, serverTimestamp }] = await Promise.all([getDb(), fs()]);
  const now = serverTimestamp();
  const ref = await addDoc(collection(db, VACANCIES), { ...clean(v), createdAt: now, updatedAt: now });
  return ref.id;
}

/** Updates all editable fields; createdAt is left untouched. */
export async function updateVacancy(id, v) {
  const [db, { doc, updateDoc, serverTimestamp }] = await Promise.all([getDb(), fs()]);
  await updateDoc(doc(db, VACANCIES, id), { ...clean(v), updatedAt: serverTimestamp() });
}

export async function deleteVacancy(id) {
  const [db, { doc, deleteDoc }] = await Promise.all([getDb(), fs()]);
  await deleteDoc(doc(db, VACANCIES, id));
}
