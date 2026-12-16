// ============================================================
// components/home/NextLessonCard.tsx : grande carte « PROCHAIN COURS » (style Fineed)
// ============================================================
// Carte sombre (t.ink) avec accents vert citron : icône de la matière, nom,
// professeur et salle, horaire, et "Se termine dans…" / "Commence dans…".
// Pendant un cours, une barre de progression vert citron montre l'avancement.
// La LOGIQUE (quel cours, combien de minutes) vient de getNextLesson (utils/time).
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { subjectIcon } from '@/constants/subjects';
import { getSubject } from '@/data/mock';
import { fonts, radius, space, useTheme } from '@/theme';
import { formatDuration, relativeDayLabel, type NextLesson } from '@/utils/time';
import { Card } from '../Card';

type Props = { next: NextLesson | null; now: Date; onPress: () => void };

export function NextLessonCard({ next, now, onPress }: Props) {
  const t = useTheme();

  if (!next) {
    return (
      <Card style={styles.empty}>
        <Ionicons name="moon-outline" size={28} color={t.muted} />
        <Text style={[styles.emptyText, { color: t.muted }]}>Aucun cours à venir.</Text>
      </Card>
    );
  }

  const subject = getSubject(next.lesson.subjectId);
  const ongoing = next.status === 'ongoing';

  let when: string;
  if (ongoing) when = `Se termine dans ${formatDuration(next.minutes)}`;
  else if (next.dayOffset === 0) when = `Commence dans ${formatDuration(next.minutes)}`;
  else when = `${relativeDayLabel(next.dayOffset, now)} à ${next.lesson.start}`;

  // Texte secondaire sur fond sombre : la couleur `onInk` à ~65 % d'opacité (suffixe "A6").
  const soft = `${t.onInk}A6`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${ongoing ? 'Cours en cours' : 'Prochain cours'} : ${subject?.name ?? 'Cours'}, ${when}`}
      style={({ pressed }) => [styles.hero, { backgroundColor: t.ink }, pressed && styles.pressed]}
    >
      {/* Ligne 1 : icône + matière + professeur/salle */}
      <View style={styles.top}>
        <View style={[styles.icon, { backgroundColor: t.primary }]}>
          <Ionicons
            name={subjectIcon(next.lesson.subjectId)}
            size={24}
            color={t.onPrimary}
          />
        </View>
        <View style={styles.flex}>
          <Text numberOfLines={1} style={[styles.title, { color: t.onInk }]}>
            {subject?.name ?? 'Cours'}
          </Text>
          <Text numberOfLines={1} style={[styles.meta, { color: soft }]}>
            {subject ? `${subject.teacher} · ` : ''}Salle {next.lesson.room}
          </Text>
        </View>
      </View>

      {/* Ligne 2 : pastille d'état + horaire */}
      <View style={styles.row}>
        <View style={[styles.pill, { backgroundColor: t.primary }]}>
          <Text style={[styles.pillText, { color: t.onPrimary }]}>
            {ongoing ? '● En cours' : 'À venir'}
          </Text>
        </View>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={16} color={soft} />
          <Text style={[styles.time, { color: t.onInk }]}>
            {next.lesson.start} - {next.lesson.end}
          </Text>
        </View>
      </View>

      <Text style={[styles.when, { color: t.onInk }]}>{when}</Text>

      {ongoing ? (
        <View style={[styles.track, { backgroundColor: `${t.onInk}26` }]}>
          <View
            style={[
              styles.fill,
              { backgroundColor: t.primary, width: `${Math.round(next.progress * 100)}%` },
            ]}
          />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.card + 4, padding: space.xl - 4, gap: space.lg },
  pressed: { opacity: 0.9 },
  top: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  icon: {
    width: 52,
    height: 52,
    borderRadius: radius.input,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1, gap: 2 },
  title: { fontSize: 20, fontFamily: fonts.bold },
  meta: { fontSize: 14, fontFamily: fonts.medium },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pill: { borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  pillText: { fontSize: 12, fontFamily: fonts.bold },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  time: { fontSize: 14, fontFamily: fonts.semibold },
  when: { fontSize: 16, fontFamily: fonts.bold },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: space.xl },
  emptyText: { fontFamily: fonts.medium },
});
