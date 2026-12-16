import type { Student } from '../types';

// { firstName: "Awa", lastName: "Koné" } -> "AK"
export const initialsOf = (s: Pick<Student, 'firstName' | 'lastName'>): string =>
  `${s.firstName.charAt(0)}${s.lastName.charAt(0)}`.toUpperCase();

// "Jean Paul Dupont" -> { firstName: "Jean", lastName: "Paul Dupont" }
export function splitFullName(fullName: string): Pick<Student, 'firstName' | 'lastName'> {
  const [firstName = '', ...rest] = fullName.trim().split(/\s+/);
  return { firstName, lastName: rest.join(' ') };
}

// { firstName: "Jean", lastName: "Dupont" } -> "Jean Dupont"
export const fullNameOf = (s: Pick<Student, 'firstName' | 'lastName'>): string =>
  `${s.firstName} ${s.lastName}`.trim();

// Prépare un texte pour la recherche : minuscules et SANS accents
// ("Mathématiques" -> "mathematiques"), pour que "francais" trouve "Français".
// normalize('NFD') sépare la lettre de son accent, puis la regex supprime l'accent.
export function normalizeSearch(text: string): string {
  const lower = text.toLowerCase();
  return typeof lower.normalize === 'function'
    ? lower.normalize('NFD').replace(/[̀-ͯ]/g, '')
    : lower;
}

// Vrai si `query` apparaît dans l'un des textes (recherche souple, voir ci-dessus).
export const matchesSearch = (query: string, ...texts: string[]): boolean => {
  const q = normalizeSearch(query.trim());
  return q === '' || texts.some((txt) => normalizeSearch(txt).includes(q));
};

const MONTHS = [
  'janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin',
  'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.',
];

// "2026-10-28" -> "28 oct. 2026"
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

