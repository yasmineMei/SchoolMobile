// ============================================================
// constants/subjects.ts : l'ICÔNE de chaque matière (partagée par tous les écrans)
// ============================================================
// Record<string, IconName> = un objet "clé -> valeur" : id de la matière -> nom d'icône.
import type { IconName } from '@/types';

const SUBJECT_ICONS: Record<string, IconName> = {
  maths: 'calculator-outline',
  francais: 'book-outline',
  hg: 'earth-outline',
  svt: 'leaf-outline',
  anglais: 'language-outline',
};

// Icône d'une matière, avec une icône générique si la matière est inconnue.
export const subjectIcon = (subjectId: string): IconName =>
  SUBJECT_ICONS[subjectId] ?? 'school-outline';
