// ============================================================
// app/announcements/index.tsx : ANNONCES (adresse "/announcements")
// ============================================================
// Équivalent des « Notifications » de Fineed : on l'ouvre en touchant la cloche.
// Les annonces sont triées de la plus récente à la plus ancienne, puis groupées
// en « Aujourd'hui », « Hier » et « Plus ancien ». Une ligne = icône de catégorie,
// titre, heure ; un appui ouvre le détail.
import { StyleSheet, Text, View } from 'react-native';

import { AnnouncementRow } from '@/components/AnnouncementRow';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ui';
import { announcements } from '@/data/mock';
import { useNow } from '@/hooks/use-now';
import { fonts, space, useTheme } from '@/theme';
import type { Announcement } from '@/types';
import { dayGroup, type DayGroup } from '@/utils/time';

const GROUP_ORDER: DayGroup[] = ["Aujourd'hui", 'Hier', 'Plus ancien'];

export default function AnnouncementsScreen() {
  const t = useTheme();
  const now = useNow();

  // Plus récente d'abord : on compare "date + heure" ("2026-12-16 08:30") comme du texte.
  const sorted = [...announcements].sort((a, b) =>
    `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`),
  );

  // Regroupe : { "Aujourd'hui": [...], "Hier": [...], "Plus ancien": [...] }
  const groups = new Map<DayGroup, Announcement[]>();
  for (const a of sorted) {
    const key = dayGroup(a.date, now);
    groups.set(key, [...(groups.get(key) ?? []), a]);
  }

  return (
    <Screen safeTop>
      <ScreenHeader title="Annonces" />

      {sorted.length === 0 ? (
        <Card style={styles.empty}>
          <Text style={[styles.emptyText, { color: t.muted }]}>Aucune annonce pour le moment.</Text>
        </Card>
      ) : (
        GROUP_ORDER.filter((g) => groups.has(g)).map((g) => (
          <View key={g} style={styles.group}>
            <Text style={[styles.groupTitle, { color: t.text }]} accessibilityRole="header">
              {g}
            </Text>
            {groups.get(g)?.map((a) => <AnnouncementRow key={a.id} announcement={a} />)}
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.md },
  groupTitle: { fontSize: 16, fontFamily: fonts.bold, marginTop: space.sm },
  empty: { alignItems: 'center', paddingVertical: space.xl },
  emptyText: { fontFamily: fonts.medium },
});
