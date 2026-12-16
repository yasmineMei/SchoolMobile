// ============================================================
// components/home/SubjectCard.tsx : carte MATIÈRE du carrousel (« Recommended » de Fineed)
// ============================================================
// Fond pastel de la couleur de la matière, icône dans un rond blanc, nom,
// professeur et moyenne. Un appui ouvre le détail de la matière.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { subjectIcon } from '@/constants/subjects';
import { fonts, radius, space, useTheme } from '@/theme';
import type { Subject } from '@/types';
import { formatAverage } from '@/utils/grades';

type Props = { subject: Subject; average: number | null };

export function SubjectCard({ subject, average }: Props) {
  const t = useTheme();
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.push({ pathname: '/grades/[subject]', params: { subject: subject.id } })
      }
      accessibilityRole="button"
      accessibilityLabel={`${subject.name}, moyenne ${formatAverage(average)}`}
      // `${couleur}22` : la couleur de la matière à ~13 % d'opacité (fond pastel).
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: `${subject.color}22` },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: t.card }]}>
        <Ionicons name={subjectIcon(subject.id)} size={24} color={subject.color} />
      </View>

      <View style={styles.texts}>
        <Text numberOfLines={1} style={[styles.name, { color: t.text }]}>
          {subject.name}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="person-outline" size={13} color={t.muted} />
          <Text numberOfLines={1} style={[styles.meta, { color: t.muted }]}>
            {subject.teacher}
          </Text>
        </View>
      </View>

      <View style={styles.averageRow}>
        <Text style={[styles.average, { color: t.text }]}>{formatAverage(average)}</Text>
        <Text style={[styles.outOf, { color: t.muted }]}>/20</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: 168, borderRadius: radius.card, padding: space.lg, gap: space.md },
  pressed: { opacity: 0.8 },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: { gap: 4 },
  name: { fontSize: 16, fontFamily: fonts.bold },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  meta: { flexShrink: 1, fontSize: 12, fontFamily: fonts.medium },
  averageRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  average: { fontSize: 22, fontFamily: fonts.extrabold },
  outOf: { fontSize: 13, fontFamily: fonts.medium },
});
