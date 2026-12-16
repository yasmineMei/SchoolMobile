// ============================================================
// app/(tabs)/grades.tsx : NOTES (adresse "/grades"), style Fineed
// ============================================================
//  - grande carte sombre : moyenne générale pondérée + nombre de notes
//  - « Par matière » : une carte par matière (icône pastel, coefficient, moyenne
//    et barre de progression sur 20) ; un appui ouvre le détail de la matière
//  - « Dernières notes »
// Les calculs (moyennes, coefficients) viennent de utils/grades : inchangés.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { GradeRow } from '@/components/GradeRow';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { subjectIcon } from '@/constants/subjects';
import { grades, subjects } from '@/data/mock';
import { fonts, radius, space, useTheme } from '@/theme';
import { formatAverage, overallAverage, subjectAverage } from '@/utils/grades';

export default function GradesScreen() {
  const t = useTheme();
  const router = useRouter();
  const overall = overallAverage(grades, subjects);
  const latest = [...grades].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <Screen>
      {/* ---------- Moyenne générale ---------- */}
      <View style={[styles.hero, { backgroundColor: t.ink }]}>
        <Text style={[styles.heroLabel, { color: `${t.onInk}A6` }]}>Moyenne générale</Text>
        <Text style={[styles.heroValue, { color: t.onInk }]}>
          {formatAverage(overall)}
          <Text style={[styles.heroUnit, { color: `${t.onInk}A6` }]}> / 20</Text>
        </Text>
        <View style={[styles.heroPill, { backgroundColor: t.primary }]}>
          <Text style={[styles.heroPillText, { color: t.onPrimary }]}>
            {grades.length} notes · {subjects.length} matières
          </Text>
        </View>
      </View>

      {/* ---------- Par matière ---------- */}
      <View style={styles.section}>
        <SectionTitle title="Par matière" />
        {subjects.map((s) => {
          const avg = subjectAverage(grades, s.id);
          return (
            <Card
              key={s.id}
              onPress={() =>
                router.push({ pathname: '/grades/[subject]', params: { subject: s.id } })
              }
              accessibilityLabel={`${s.name}, moyenne ${formatAverage(avg)}`}
              style={styles.row}
            >
              <View style={[styles.icon, { backgroundColor: `${s.color}22` }]}>
                <Ionicons name={subjectIcon(s.id)} size={22} color={s.color} />
              </View>
              <View style={styles.flex}>
                <View style={styles.nameRow}>
                  <Text numberOfLines={1} style={[styles.name, { color: t.text }]}>
                    {s.name}
                  </Text>
                  <Text style={[styles.avg, { color: t.text }]}>{formatAverage(avg)}</Text>
                </View>
                <Text style={[styles.meta, { color: t.muted }]}>Coef. {s.coefficient}</Text>
                {/* Barre de progression : la moyenne sur 20 en pourcentage de largeur. */}
                <View style={[styles.track, { backgroundColor: `${s.color}22` }]}>
                  <View
                    style={[
                      styles.fill,
                      { backgroundColor: s.color, width: `${((avg ?? 0) / 20) * 100}%` },
                    ]}
                  />
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={t.muted} />
            </Card>
          );
        })}
      </View>

      {/* ---------- Dernières notes ---------- */}
      <View style={styles.section}>
        <SectionTitle title="Dernières notes" />
        {latest.map((g) => (
          <GradeRow key={g.id} grade={g} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.card + 4, padding: space.xl, alignItems: 'center', gap: space.sm },
  heroLabel: { fontSize: 14, fontFamily: fonts.medium },
  heroValue: { fontSize: 44, fontFamily: fonts.extrabold, letterSpacing: -1 },
  heroUnit: { fontSize: 18, fontFamily: fonts.medium },
  heroPill: { borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 6 },
  heroPillText: { fontSize: 13, fontFamily: fonts.bold },
  section: { gap: space.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1, gap: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  name: { flex: 1, fontSize: 16, fontFamily: fonts.semibold },
  avg: { fontSize: 16, fontFamily: fonts.bold },
  meta: { fontSize: 12, fontFamily: fonts.medium },
  track: { height: 6, borderRadius: 3, overflow: 'hidden', marginTop: 2 },
  fill: { height: 6, borderRadius: 3 },
});
