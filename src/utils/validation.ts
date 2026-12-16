// ============================================================
// utils/validation.ts : vérifications SIMPLES des formulaires (connexion, inscription)
// ============================================================
// Il n'y a pas de serveur : on vérifie seulement le FORMAT de ce qui est saisi.
// Chaque fonction "…Error" renvoie le message d'erreur à afficher, ou null si c'est bon.

// Expression régulière (regex) : "quelque chose @ quelque chose . quelque chose", sans espace.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Numéro d'élève au format "2026-1243" : 4 chiffres, un tiret, au moins 3 chiffres.
const STUDENT_NUMBER_RE = /^\d{4}-\d{3,}$/;

export const MIN_PASSWORD_LENGTH = 6;

export const isEmail = (value: string): boolean => EMAIL_RE.test(value.trim());

export const isStudentNumber = (value: string): boolean => STUDENT_NUMBER_RE.test(value.trim());

// Téléphone : au moins 8 chiffres, en ignorant espaces, points, tirets et le "+" initial.
export const isPhone = (value: string): boolean => {
  const digits = value.replace(/[\s.\-()]/g, '').replace(/^\+/, '');
  return /^\d{8,15}$/.test(digits);
};

// Identifiant de connexion : un e-mail OU un numéro d'élève.
export function identifierError(value: string): string | null {
  if (!value.trim()) return 'Saisis ton e-mail ou ton numéro d’élève.';
  if (!isEmail(value) && !isStudentNumber(value)) {
    return 'E-mail ou numéro d’élève invalide (ex. : 2026-1243).';
  }
  return null;
}

export function nameError(value: string): string | null {
  if (value.trim().length < 2) return 'Saisis ton nom complet.';
  return null;
}

export function emailError(value: string): string | null {
  if (!value.trim()) return 'Saisis ton e-mail.';
  if (!isEmail(value)) return 'E-mail invalide (ex. : prenom.nom@ecole.fr).';
  return null;
}

export function requiredError(value: string, label: string): string | null {
  return value.trim() ? null : `Saisis ${label}.`;
}

export function phoneError(value: string): string | null {
  if (!value.trim()) return 'Saisis ton numéro de téléphone.';
  if (!isPhone(value)) return 'Numéro invalide (ex. : 07 12 34 56 78).';
  return null;
}

// La confirmation doit être identique au mot de passe.
export function confirmError(password: string, confirm: string): string | null {
  if (!confirm) return 'Confirme ton mot de passe.';
  if (confirm !== password) return 'Les mots de passe ne sont pas identiques.';
  return null;
}

export function passwordError(value: string): string | null {
  if (!value) return 'Saisis ton mot de passe.';
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Au moins ${MIN_PASSWORD_LENGTH} caractères.`;
  }
  return null;
}
