// ============================================================
// app/(tabs)/homework.tsx : DEVOIRS (adresse "/homework")
// ============================================================
//  - résumé : « 3 à faire · 2 faits » + barre de progression vert citron
//  - pastilles de filtre : À faire / Faits / Tous
//  - une HomeworkCard par devoir (date limite la plus proche d'abord), avec son
//    rond à cocher ; un appui sur la carte ouvre le détail du devoir.
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { HomeworkCard } from '@/components/HomeworkCard';
import { Screen } from '@/components/Screen';
import { Pill } from '@/components/ui';
import { useHomework } from '@/context/HomeworkContext';
import { homework } from '@/data/mock';
import { useNow } from '@/hooks/use-now';
import { fonts, radius, space, useTheme } from '@/theme';

type Filter = 'todo' | 'done' | 'all';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'todo', label: 'À faire' },
  { key: 'done', label: 'Faits' },
  { key: 'all', label: 'Tous' },
];

const EMPTY_LABELS: Record<Filter, string> = {
  todo: 'Tous tes devoirs sont faits, bravo ! 🎉',
  done: 'Aucun devoir marqué comme fait pour l’instant.',
  all: 'Aucun devoir.',
};

export default function HomeworkScreen() {
  const t = useTheme();
  const now = useNow();
  const { isDone, toggle } = useHomework();
  const [filter, setFilter] = useState<Filter>('todo');

  const sorted = [...homework].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const doneCount = sorted.filter((h) => isDone(h.id)).length;
  const todoCount = sorted.length - doneCount;
  const visible = sorted.filter((h) =>
    filter === 'all' ? true : filter === 'done' ? isDone(h.id) : !isDone(h.id),
  );
  const progress = sorted.length === 0 ? 0 : doneCount / sorted.length;

  return (
    <Screen>
      {/* ---------- Résumé ---------- */}
      <Card style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryValue, { color: t.text }]}>{todoCount}</Text>
          <Text style={[styles.summaryLabel, { color: t.muted }]}>
            à faire · {doneCount} fait{doneCount > 1 ? 's' : ''}
          </Text>
        </View>
        <View style={[styles.track, { backgroundColor: t.border }]}>
          <View
            style={[styles.fill, { backgroundColor: t.primary, width: `${progress * 100}%` }]}
          />
        </View>
      </Card>

      {/* ---------- Filtres ---------- */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.bleed}
        contentContainerStyle={styles.pills}
      >
        {FILTERS.map((f) => (
          <Pill
            key={f.key}
            label={f.label}
            active={f.key === filter}
            onPress={() => setFilter(f.key)}
          />
        ))}
      </ScrollView>

      {/* ---------- Liste ---------- */}
      {visible.length === 0 ? (
        <Card style={styles.empty}>
          <Text style={[styles.emptyText, { color: t.muted }]}>{EMPTY_LABELS[filter]}</Text>
        </Card>
      ) : (
        <View style={styles.list}>
          {visible.map((h) => (
            <HomeworkCard
              key={h.id}
              homework={h}
              now={now}
              done={isDone(h.id)}
              onToggle={() => toggle(h.id)}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { gap: space.md },
  summaryRow: { flexDirection: 'row', alignItems: 'baseline', gap: space.sm },
  summaryValue: { fontSize: 32, fontFamily: fonts.extrabold },
  summaryLabel: { fontSize: 15, fontFamily: fonts.medium },
  track: { height: 8, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: 8, borderRadius: radius.pill },
  bleed: { marginHorizontal: -space.lg, flexGrow: 0 },
  pills: { paddingHorizontal: space.lg, gap: space.sm, paddingVertical: 4 },
  list: { gap: space.md },
  empty: { alignItems: 'center', paddingVertical: space.xl },
  emptyText: { fontFamily: fonts.medium, textAlign: 'center' },
});
