// ============================================================
// components/LessonRow.tsx : carte d'un COURS (écran Horaires)
// ============================================================
// [icône pastel]  Matière                 08:00
//                 Professeur · Salle B12   09:00
// - `status` (facultatif, seulement pour le jour même) : un cours terminé est
//   estompé, un cours en cours affiche une pastille « En cours ».
// - `onPress` : ouvre le détail de la matière.
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { subjectIcon } from '../constants/subjects';
import { getSubject } from '../data/mock';
import { fonts, radius, space, useTheme } from '../theme';
import type { Lesson } from '../types';
import type { LessonStatus } from '../utils/time';
import { Card } from './Card';
import { Badge } from './ui';

type Props = { lesson: Lesson; status?: LessonStatus; onPress?: () => void };

export function LessonRow({ lesson, status, onPress }: Props) {
  const t = useTheme();
  const subject = getSubject(lesson.subjectId);
  const color = subject?.color ?? t.primary;

  return (
    <Card
      onPress={onPress}
      accessibilityLabel={`${subject?.name ?? 'Cours'}, de ${lesson.start} à ${lesson.end}, salle ${lesson.room}`}
      style={[styles.card, status === 'done' && styles.done]}
    >
      <View style={[styles.icon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={subjectIcon(lesson.subjectId)} size={22} color={color} />
      </View>

      <View style={styles.info}>
        <Text numberOfLines={1} style={[styles.name, { color: t.text }]}>
          {subject?.name ?? 'Cours'}
        </Text>
        <Text numberOfLines={1} style={[styles.meta, { color: t.muted }]}>
          {subject ? `${subject.teacher} · ` : ''}Salle {lesson.room}
        </Text>
        {status === 'ongoing' ? <Badge label="● En cours" color={color} /> : null}
      </View>

      <View style={styles.times}>
        <Text style={[styles.start, { color: t.text }]}>{lesson.start}</Text>
        <Text style={[styles.end, { color: t.muted }]}>{lesson.end}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  done: { opacity: 0.5 },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, gap: 4 },
  name: { fontSize: 16, fontFamily: fonts.semibold },
  meta: { fontSize: 13, fontFamily: fonts.regular },
  times: { alignItems: 'flex-end', gap: 2 },
  start: { fontSize: 15, fontFamily: fonts.bold },
  end: { fontSize: 13, fontFamily: fonts.medium },
});
