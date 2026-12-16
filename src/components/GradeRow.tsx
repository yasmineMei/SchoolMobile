// ============================================================
// components/GradeRow.tsx : une NOTE (détail d'une matière, profil, bulletin)
// ============================================================
// [icône pastel]  Titre de l'évaluation          [ 14/20 ]
//                 Matière · 5 oct. 2026
// La pastille de la note est colorée selon le résultat ramené sur 20 :
// vert (14 et plus), orange (de 10 à 14), rouge (moins de 10).
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { subjectIcon } from '@/constants/subjects';
import { getSubject } from '@/data/mock';
import { fonts, radius, space, useTheme } from '@/theme';
import type { Grade } from '@/types';
import { formatDate } from '@/utils/format';
import { toTwenty } from '@/utils/grades';
import { Card } from './Card';

type Props = { grade: Grade; showSubject?: boolean };

export function GradeRow({ grade, showSubject = true }: Props) {
  const t = useTheme();
  const subject = getSubject(grade.subjectId);
  const color = subject?.color ?? t.primary;

  const onTwenty = toTwenty(grade);
  const tone = onTwenty >= 14 ? t.success : onTwenty >= 10 ? t.warning : t.danger;

  return (
    <Card style={styles.row}>
      <View style={[styles.icon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={subjectIcon(grade.subjectId)} size={20} color={color} />
      </View>

      <View style={styles.flex}>
        <Text numberOfLines={1} style={[styles.title, { color: t.text }]}>
          {grade.title}
        </Text>
        <Text numberOfLines={1} style={[styles.meta, { color: t.muted }]}>
          {showSubject && subject ? `${subject.name} · ` : ''}
          {formatDate(grade.date)}
        </Text>
      </View>

      <View style={[styles.score, { backgroundColor: `${tone}22` }]}>
        <Text style={[styles.scoreText, { color: tone }]}>
          {grade.score}/{grade.outOf}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1, gap: 3 },
  title: { fontSize: 15, fontFamily: fonts.semibold },
  meta: { fontSize: 13, fontFamily: fonts.regular },
  score: { borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  scoreText: { fontSize: 15, fontFamily: fonts.bold },
});
