// ============================================================
// app/report.tsx : BULLETIN (adresse "/report"), équivalent du « CV » de Fineed
// ============================================================
// Ouvert depuis le profil (« Mon bulletin »). De haut en bas :
//  - en-tête + carte titre (élève, date) et bouton vert « Télécharger » (désactivé)
//  - deux colonnes : « Moyennes par matière » | « Informations de l'élève »
//    (elles passent l'une sous l'autre si l'écran est trop étroit)
//  - « Devoirs rendus » : les devoirs marqués comme faits, avec un badge « Rendu »
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { HomeworkCard } from '@/components/HomeworkCard';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { Button, ScreenHeader } from '@/components/ui';
import { useHomework } from '@/context/HomeworkContext';
import { useSession } from '@/context/SessionContext';
import { grades, homework, subjects } from '@/data/mock';
import { useNow } from '@/hooks/use-now';
import { fonts, radius, space, useTheme } from '@/theme';
import { fullNameOf } from '@/utils/format';
import { formatAverage, overallAverage, subjectAverage } from '@/utils/grades';
import { formatLongDate } from '@/utils/time';

export default function ReportScreen() {
  const t = useTheme();
  const now = useNow();
  const { student } = useSession();
  const { isDone } = useHomework();

  const overall = overallAverage(grades, subjects);
  const handedIn = homework
    .filter((h) => isDone(h.id))
    .sort((a, b) => b.dueDate.localeCompare(a.dueDate));

  const infos: { label: string; value: string }[] = [
    { label: 'Nom', value: fullNameOf(student) },
    { label: 'Classe', value: student.className },
    { label: 'Établissement', value: student.school },
    { label: 'N° élève', value: student.studentNumber },
  ];

  return (
    <Screen safeTop>
      <ScreenHeader title="Bulletin" />

      {/* ---------- Carte titre + téléchargement ---------- */}
      <Card style={styles.titleCard}>
        <View style={styles.titleRow}>
          <View style={[styles.docIcon, { backgroundColor: `${t.danger}22` }]}>
            <Ionicons name="document-text-outline" size={26} color={t.danger} />
          </View>
          <View style={styles.flex}>
            <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
              Bulletin scolaire
            </Text>
            <Text style={[styles.muted, { color: t.muted }]}>
              {fullNameOf(student)} · édité le {formatLongDate(now)}
            </Text>
          </View>
        </View>
        <Button label="Télécharger" icon="download-outline" disabled />
        <Text style={[styles.caption, { color: t.muted }]}>
          Le téléchargement en PDF sera bientôt disponible.
        </Text>
      </Card>

      {/* ---------- Deux colonnes ---------- */}
      <View style={styles.columns}>
        <Card style={styles.column}>
          <Text style={[styles.columnTitle, { color: t.text }]}>Moyennes par matière</Text>
          {subjects.map((s) => (
            <View key={s.id} style={styles.line}>
              <View style={[styles.dot, { backgroundColor: s.color }]} />
              <Text numberOfLines={1} style={[styles.lineLabel, { color: t.muted }]}>
                {s.name}
              </Text>
              <Text style={[styles.lineValue, { color: t.text }]}>
                {formatAverage(subjectAverage(grades, s.id))}
              </Text>
            </View>
          ))}
          <View style={[styles.total, { borderTopColor: t.border }]}>
            <Text style={[styles.lineLabel, { color: t.text }]}>Générale</Text>
            <View style={[styles.totalPill, { backgroundColor: t.primary }]}>
              <Text style={[styles.lineValue, { color: t.onPrimary }]}>{formatAverage(overall)}</Text>
            </View>
          </View>
        </Card>

        <Card style={styles.column}>
          <Text style={[styles.columnTitle, { color: t.text }]}>Informations de l’élève</Text>
          {infos.map((i) => (
            <View key={i.label} style={styles.info}>
              <Text style={[styles.infoLabel, { color: t.muted }]}>{i.label}</Text>
              <Text style={[styles.infoValue, { color: t.text }]}>{i.value}</Text>
            </View>
          ))}
        </Card>
      </View>

      {/* ---------- Devoirs rendus ---------- */}
      <View style={styles.section}>
        <SectionTitle title={`Devoirs rendus (${handedIn.length})`} />
        {handedIn.length === 0 ? (
          <Card>
            <Text style={[styles.muted, { color: t.muted }]}>
              Aucun devoir rendu pour l’instant. Marque un devoir comme fait pour le voir ici.
            </Text>
          </Card>
        ) : (
          handedIn.map((h) => (
            <HomeworkCard key={h.id} homework={h} now={now} done doneLabel="Rendu" />
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  titleCard: { gap: space.lg },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  docIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.input,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 18, fontFamily: fonts.bold },
  muted: { fontSize: 13, fontFamily: fonts.medium },
  caption: { fontSize: 12, fontFamily: fonts.regular, textAlign: 'center', marginTop: -space.sm },

  // flexWrap + minWidth : 2 colonnes si la place suffit, sinon l'une sous l'autre.
  columns: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  column: { flex: 1, minWidth: 160, gap: space.md },
  columnTitle: { fontSize: 15, fontFamily: fonts.bold },
  line: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  dot: { width: 8, height: 8, borderRadius: 4 },
  lineLabel: { flex: 1, fontSize: 13, fontFamily: fonts.medium },
  lineValue: { fontSize: 14, fontFamily: fonts.bold },
  total: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth * 2,
    paddingTop: space.md,
  },
  totalPill: { borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  info: { gap: 2 },
  infoLabel: { fontSize: 12, fontFamily: fonts.medium },
  infoValue: { fontSize: 14, fontFamily: fonts.semibold },

  section: { gap: space.md },
});
