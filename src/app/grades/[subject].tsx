// ============================================================
// app/grades/[subject].tsx : DÉTAIL D'UNE MATIÈRE (adresse "/grades/maths"…)
// ============================================================
// Même esprit que le détail d'une offre Fineed :
//  - en-tête : retour + « Matière »
//  - grande carte pastel : icône, nom, professeur, moyenne et coefficient
//  - « Cours de la semaine » : petites pastilles jour + heure
//  - « Notes » : une ligne par évaluation (la plus récente d'abord)
//  - « Devoirs » : les devoirs de la matière, chacun avec son rond à cocher
// (pas de bouton « Marquer comme fait » global : il n'a pas de sens pour une matière).
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { GradeRow } from '@/components/GradeRow';
import { HomeworkCard } from '@/components/HomeworkCard';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { Button, ScreenHeader } from '@/components/ui';
import { subjectIcon } from '@/constants/subjects';
import { useHomework } from '@/context/HomeworkContext';
import { getSubject, grades, homework, lessons } from '@/data/mock';
import { useNow } from '@/hooks/use-now';
import { fonts, radius, space, useTheme } from '@/theme';
import { WEEKDAYS } from '@/types';
import { formatAverage, subjectAverage } from '@/utils/grades';
import { toMinutes } from '@/utils/time';

export default function SubjectDetailScreen() {
  const t = useTheme();
  const router = useRouter();
  const now = useNow();
  const { isDone, toggle } = useHomework();
  const { subject: subjectId } = useLocalSearchParams<{ subject: string }>();

  const subject = getSubject(subjectId);

  if (!subject) {
    return (
      <Screen safeTop>
        <ScreenHeader title="Matière" />
        <Card style={styles.notFound}>
          <Ionicons name="help-circle-outline" size={36} color={t.muted} />
          <Text style={[styles.mutedText, { color: t.muted }]}>Cette matière est introuvable.</Text>
          <Button label="Voir mes notes" onPress={() => router.replace('/grades')} />
        </Card>
      </Screen>
    );
  }

  const average = subjectAverage(grades, subject.id);
  const subjectGrades = grades
    .filter((g) => g.subjectId === subject.id)
    .sort((a, b) => b.date.localeCompare(a.date)); // plus récente d'abord
  const subjectHomework = homework
    .filter((h) => h.subjectId === subject.id)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  // Cours de la matière, dans l'ordre de la semaine puis de la journée.
  const subjectLessons = lessons
    .filter((l) => l.subjectId === subject.id)
    .sort(
      (a, b) =>
        WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day) || toMinutes(a.start) - toMinutes(b.start),
    );

  return (
    <Screen safeTop>
      <ScreenHeader title="Matière" />

      {/* ---------- Carte pastel de la matière ---------- */}
      <View style={[styles.hero, { backgroundColor: `${subject.color}22` }]}>
        <View style={[styles.bigIcon, { backgroundColor: t.card }]}>
          <Ionicons name={subjectIcon(subject.id)} size={36} color={subject.color} />
        </View>
        <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
          {subject.name}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="person-outline" size={14} color={t.muted} />
          <Text style={[styles.mutedText, { color: t.muted }]}>{subject.teacher}</Text>
        </View>

        <View style={styles.stats}>
          <View style={[styles.stat, { backgroundColor: t.card }]}>
            <Text style={[styles.statLabel, { color: t.muted }]}>Moyenne</Text>
            <Text style={[styles.statValue, { color: t.text }]}>
              {formatAverage(average)}
              <Text style={[styles.statUnit, { color: t.muted }]}> /20</Text>
            </Text>
          </View>
          <View style={[styles.stat, { backgroundColor: t.card }]}>
            <Text style={[styles.statLabel, { color: t.muted }]}>Coefficient</Text>
            <Text style={[styles.statValue, { color: t.text }]}>{subject.coefficient}</Text>
          </View>
        </View>
      </View>

      {/* ---------- Cours de la semaine ---------- */}
      {subjectLessons.length > 0 ? (
        <View style={styles.section}>
          <SectionTitle title="Cours de la semaine" />
          <View style={styles.chips}>
            {subjectLessons.map((l) => (
              <View key={l.id} style={[styles.chip, { backgroundColor: t.card, boxShadow: t.shadow }]}>
                <Text style={[styles.chipDay, { color: t.text }]}>{l.day}</Text>
                <Text style={[styles.chipTime, { color: t.muted }]}>
                  {l.start} · {l.room}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {/* ---------- Notes ---------- */}
      <View style={styles.section}>
        <SectionTitle title={`Notes (${subjectGrades.length})`} />
        {subjectGrades.length === 0 ? (
          <Card>
            <Text style={[styles.mutedText, { color: t.muted }]}>Pas encore de note.</Text>
          </Card>
        ) : (
          subjectGrades.map((g) => <GradeRow key={g.id} grade={g} showSubject={false} />)
        )}
      </View>

      {/* ---------- Devoirs ---------- */}
      <View style={styles.section}>
        <SectionTitle title="Devoirs" />
        {subjectHomework.length === 0 ? (
          <Card>
            <Text style={[styles.mutedText, { color: t.muted }]}>Aucun devoir pour cette matière.</Text>
          </Card>
        ) : (
          subjectHomework.map((h) => (
            <HomeworkCard
              key={h.id}
              homework={h}
              now={now}
              done={isDone(h.id)}
              onToggle={() => toggle(h.id)}
            />
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.card + 4, padding: space.xl - 4, alignItems: 'center', gap: space.sm },
  bigIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: { fontSize: 24, fontFamily: fonts.extrabold, textAlign: 'center' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mutedText: { fontSize: 14, fontFamily: fonts.medium },
  stats: { flexDirection: 'row', gap: space.md, marginTop: space.sm, alignSelf: 'stretch' },
  stat: { flex: 1, borderRadius: radius.input, padding: space.md, alignItems: 'center', gap: 2 },
  statLabel: { fontSize: 12, fontFamily: fonts.medium },
  statValue: { fontSize: 22, fontFamily: fonts.extrabold },
  statUnit: { fontSize: 13, fontFamily: fonts.medium },
  section: { gap: space.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: { borderRadius: radius.input, paddingHorizontal: 14, paddingVertical: 10, gap: 2 },
  chipDay: { fontSize: 14, fontFamily: fonts.bold },
  chipTime: { fontSize: 12, fontFamily: fonts.medium },
  notFound: { alignItems: 'center', gap: space.md, paddingVertical: space.xl },
});
