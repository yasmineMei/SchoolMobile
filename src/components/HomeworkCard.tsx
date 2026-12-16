// ============================================================
// components/HomeworkCard.tsx : carte DEVOIR (« Recently Post » de Fineed)
// ============================================================
// Icône de la matière sur fond pastel, titre, matière + date limite, et une
// pastille d'échéance colorée : rouge (en retard / aujourd'hui), orange (demain),
// grise (plus tard), ou verte « Fait » si le devoir est marqué comme fait.
// Réutilisée sur l'accueil, l'onglet Devoirs, le détail d'une matière et le bulletin.
// `onToggle` (facultatif) ajoute à droite un rond à cocher « fait / pas fait ».
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/ui';
import { subjectIcon } from '@/constants/subjects';
import { getSubject } from '@/data/mock';
import { fonts, radius, space, useTheme } from '@/theme';
import type { Homework } from '@/types';
import { formatDate } from '@/utils/format';
import { daysUntil, dueLabel } from '@/utils/time';
import { Card } from './Card';

type Props = {
  homework: Homework;
  now: Date;
  done?: boolean;
  doneLabel?: string; // texte de la pastille quand c'est fait (« Fait », « Rendu »…)
  onToggle?: () => void;
};

export function HomeworkCard({
  homework,
  now,
  done = false,
  doneLabel = 'Fait',
  onToggle,
}: Props) {
  const t = useTheme();
  const router = useRouter();
  const subject = getSubject(homework.subjectId);
  const color = subject?.color ?? t.primary;

  const days = daysUntil(homework.dueDate, now);
  const tone = days <= 0 ? t.danger : days === 1 ? t.warning : t.muted;

  return (
    <Card
      onPress={() => router.push({ pathname: '/homework/[id]', params: { id: homework.id } })}
      accessibilityLabel={`${homework.title}, ${subject?.name ?? ''}, ${done ? doneLabel : dueLabel(days)}`}
      style={styles.row}
    >
      <View style={[styles.icon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={subjectIcon(homework.subjectId)} size={22} color={color} />
      </View>

      <View style={styles.flex}>
        <Text
          numberOfLines={1}
          style={[styles.title, { color: t.text }, done && styles.doneTitle]}
        >
          {homework.title}
        </Text>
        <Text numberOfLines={1} style={[styles.meta, { color: t.muted }]}>
          {subject?.name} · {formatDate(homework.dueDate)}
        </Text>
      </View>

      {done ? (
        <Badge label={doneLabel} color={t.success} icon="checkmark" />
      ) : (
        <Badge label={dueLabel(days)} color={tone} />
      )}

      {onToggle ? (
        // Bouton DANS la carte : il capte l'appui, la carte ne s'ouvre donc pas.
        <Pressable
          onPress={onToggle}
          hitSlop={8}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: done }}
          accessibilityLabel={done ? 'Marquer comme non fait' : 'Marquer comme fait'}
        >
          <Ionicons
            name={done ? 'checkmark-circle' : 'ellipse-outline'}
            size={28}
            color={done ? t.success : t.muted}
          />
        </Pressable>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1, gap: 3 },
  title: { fontSize: 15, fontFamily: fonts.semibold },
  doneTitle: { textDecorationLine: 'line-through', opacity: 0.6 },
  meta: { fontSize: 13, fontFamily: fonts.regular },
});
