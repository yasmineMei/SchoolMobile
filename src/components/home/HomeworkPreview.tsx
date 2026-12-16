// ============================================================
// components/home/HomeworkPreview.tsx : liste de devoirs (« Devoirs récents »)
// ============================================================
// Affiche une HomeworkCard par devoir, ou un message si la liste est vide.
import { StyleSheet, Text, View } from 'react-native';

import { useHomework } from '@/context/HomeworkContext';
import { fonts, space, useTheme } from '@/theme';
import type { Homework } from '@/types';
import { Card } from '../Card';
import { HomeworkCard } from '../HomeworkCard';

type Props = { items: Homework[]; now: Date; emptyLabel?: string };

export function HomeworkPreview({ items, now, emptyLabel }: Props) {
  const t = useTheme();
  const { isDone } = useHomework();

  if (items.length === 0) {
    return (
      <Card style={styles.empty}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={[styles.emptyText, { color: t.muted }]}>
          {emptyLabel ?? 'Tous tes devoirs sont faits, bravo !'}
        </Text>
      </Card>
    );
  }

  return (
    <View style={styles.list}>
      {items.map((h) => (
        <HomeworkCard key={h.id} homework={h} now={now} done={isDone(h.id)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.md },
  empty: { alignItems: 'center', gap: 6, paddingVertical: space.xl },
  emoji: { fontSize: 28 },
  emptyText: { fontFamily: fonts.medium, textAlign: 'center' },
});
