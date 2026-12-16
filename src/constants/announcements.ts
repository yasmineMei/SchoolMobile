// ============================================================
// constants/announcements.ts : libellé, icône et couleur de chaque CATÉGORIE d'annonce
// ============================================================
// La couleur est une fonction du thème (clair/sombre), jamais une couleur en dur.
import type { Theme } from '@/theme';
import type { Announcement, IconName } from '@/types';

type CategoryMeta = { label: string; icon: IconName; color: (t: Theme) => string };

export const ANNOUNCEMENT_CATEGORIES: Record<Announcement['category'], CategoryMeta> = {
  info: { label: 'Info', icon: 'information-circle-outline', color: (t) => t.info },
  event: { label: 'Événement', icon: 'calendar-outline', color: (t) => t.warning },
  urgent: { label: 'Urgent', icon: 'alert-circle-outline', color: (t) => t.danger },
};
