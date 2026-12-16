// ============================================================
// app/(tabs)/schedule.tsx : HORAIRES (adresse "/schedule"), « Search » de Fineed
// ============================================================
// Sélecteur de jours en pastilles (Lun → Ven), résumé de la journée, puis une
// carte par cours. Toucher un cours ouvre le détail de la matière.
// Le jour sélectionné au départ est aujourd'hui (lundi le week-end).
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { LessonRow } from '@/components/LessonRow';
import { Screen } from '@/components/Screen';
import { Pill } from '@/components/ui';
import { lessons } from '@/data/mock';
import { useNow } from '@/hooks/use-now';
import { fonts, space, useTheme } from '@/theme';
import { WEEKDAYS, type Weekday } from '@/types';
import { lessonsOfDay, lessonStatus, weekdayOf } from '@/utils/time';

// Nom complet de chaque jour, pour le titre.
const DAY_NAMES: Record<Weekday, string> = {
  Lun: 'Lundi',
  Mar: 'Mardi',
  Mer: 'Mercredi',
  Jeu: 'Jeudi',
  Ven: 'Vendredi',
};

export default function ScheduleScreen() {
  const t = useTheme();
  const router = useRouter();
  const now = useNow();
  const today = weekdayOf(now); // null le week-end
  // useState(() => …) : la valeur de départ n'est calculée qu'une fois.
  const [day, setDay] = useState<Weekday>(() => today ?? 'Lun');

  const dayLessons = lessonsOfDay(lessons, day); // déjà triés par heure de début
  const isToday = day === today;
  const first = dayLessons[0];
  const last = dayLessons[dayLessons.length - 1];

  return (
    <Screen>
      {/* ---------- Pastilles des jours ---------- */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.bleed}
        contentContainerStyle={styles.days}
      >
        {WEEKDAYS.map((d) => (
          <Pill
            key={d}
            label={d === today ? `${d} · auj.` : d}
            active={d === day}
            onPress={() => setDay(d)}
          />
        ))}
      </ScrollView>

      {/* ---------- Résumé de la journée ---------- */}
      <View style={styles.summary}>
        <Text style={[styles.dayTitle, { color: t.text }]} accessibilityRole="header">
          {isToday ? "Aujourd'hui" : DAY_NAMES[day]}
        </Text>
        <Text style={[styles.dayMeta, { color: t.muted }]}>
          {dayLessons.length === 0
            ? 'Aucun cours'
            : `${dayLessons.length} cours · ${first.start} – ${last.end}`}
        </Text>
      </View>

      {/* ---------- Cours ---------- */}
      {dayLessons.length === 0 ? (
        <Card style={styles.empty}>
          <Text style={[styles.emptyText, { color: t.muted }]}>Pas de cours ce jour-là.</Text>
        </Card>
      ) : (
        <View style={styles.list}>
          {dayLessons.map((l) => (
            <LessonRow
              key={l.id}
              lesson={l}
              // Le statut (terminé / en cours) n'a de sens que pour aujourd'hui.
              status={isToday ? lessonStatus(l, now) : undefined}
              onPress={() =>
                router.push({ pathname: '/grades/[subject]', params: { subject: l.subjectId } })
              }
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  bleed: { marginHorizontal: -space.lg, flexGrow: 0 },
  days: { paddingHorizontal: space.lg, gap: space.sm, paddingVertical: 4 },
  summary: { gap: 2 },
  dayTitle: { fontSize: 22, fontFamily: fonts.extrabold },
  dayMeta: { fontSize: 14, fontFamily: fonts.medium },
  list: { gap: space.md },
  empty: { alignItems: 'center', paddingVertical: space.xl },
  emptyText: { fontFamily: fonts.medium },
});
