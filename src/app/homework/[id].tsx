// ============================================================
// app/homework/[id].tsx : DÉTAIL D'UN DEVOIR (adresse "/homework/h1"…)
// ============================================================
// Équivalent du « détail d'une offre » de Fineed :
//  - en-tête : retour + « Devoir »
//  - grande icône de la matière, titre, matière et professeur
//  - deux cartes d'info : échéance (avec pastille) et matière (coefficient)
//  - la description
//  - en bas, fixé : bouton vert « Marquer comme fait » (équivalent de « Apply »).
// Les crochets de "[id]" font de ce fichier une route DYNAMIQUE : la partie de
// l'adresse après /homework/ est lue avec useLocalSearchParams.
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Badge, Button, ScreenHeader } from '@/components/ui';
import { subjectIcon } from '@/constants/subjects';
import { useHomework } from '@/context/HomeworkContext';
import { getSubject, homework } from '@/data/mock';
import { useNow } from '@/hooks/use-now';
import { fonts, radius, space, useTheme } from '@/theme';
import { formatDate } from '@/utils/format';
import { daysUntil, dueLabel } from '@/utils/time';

export default function HomeworkDetailScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const now = useNow();
  const { isDone, toggle } = useHomework();
  const { id } = useLocalSearchParams<{ id: string }>();

  const item = homework.find((h) => h.id === id);

  // Devoir inconnu (mauvais lien) : message + retour aux devoirs.
  if (!item) {
    return (
      <Screen safeTop>
        <ScreenHeader title="Devoir" />
        <Card style={styles.notFound}>
          <Ionicons name="help-circle-outline" size={36} color={t.muted} />
          <Text style={[styles.notFoundText, { color: t.muted }]}>Ce devoir est introuvable.</Text>
          <Button label="Voir mes devoirs" onPress={() => router.replace('/homework')} />
        </Card>
      </Screen>
    );
  }

  const subject = getSubject(item.subjectId);
  const color = subject?.color ?? t.primary;
  const done = isDone(item.id);
  const days = daysUntil(item.dueDate, now);
  const tone = days <= 0 ? t.danger : days === 1 ? t.warning : t.muted;

  return (
    // Colonne : la page défile, le bouton du bas reste fixe.
    <View style={[styles.container, { backgroundColor: t.bg }]}>
      <Screen safeTop>
        <ScreenHeader title="Devoir" />

        {/* ---------- En-tête du devoir ---------- */}
        <View style={styles.hero}>
          <View style={[styles.bigIcon, { backgroundColor: `${color}22` }]}>
            <Ionicons name={subjectIcon(item.subjectId)} size={40} color={color} />
          </View>
          <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
            {item.title}
          </Text>
          <Text style={[styles.subtitle, { color: t.muted }]}>
            {subject?.name}
            {subject ? ` · ${subject.teacher}` : ''}
          </Text>
          {done ? (
            <Badge label="Fait" color={t.success} icon="checkmark" />
          ) : (
            <Badge label={dueLabel(days)} color={tone} />
          )}
        </View>

        {/* ---------- Infos clés ---------- */}
        <View style={styles.infoRow}>
          <Card style={styles.infoCard}>
            <Ionicons name="calendar-outline" size={20} color={t.text} />
            <Text style={[styles.infoLabel, { color: t.muted }]}>À rendre le</Text>
            <Text style={[styles.infoValue, { color: t.text }]}>{formatDate(item.dueDate)}</Text>
          </Card>
          <Card style={styles.infoCard}>
            <Ionicons name="ribbon-outline" size={20} color={t.text} />
            <Text style={[styles.infoLabel, { color: t.muted }]}>Coefficient</Text>
            <Text style={[styles.infoValue, { color: t.text }]}>{subject?.coefficient ?? '—'}</Text>
          </Card>
        </View>

        {/* ---------- Description ---------- */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: t.text }]}>Consignes</Text>
          <Text style={[styles.description, { color: t.muted }]}>{item.description}</Text>
        </View>
      </Screen>

      {/* ---------- Bouton fixé en bas ---------- */}
      <View
        style={[
          styles.footer,
          { backgroundColor: t.bg, paddingBottom: insets.bottom + space.lg },
        ]}
      >
        {done ? (
          <Button
            label="Marquer comme non fait"
            icon="arrow-undo-outline"
            variant="outline"
            onPress={() => toggle(item.id)}
          />
        ) : (
          <Button
            label="Marquer comme fait"
            icon="checkmark-circle-outline"
            onPress={() => toggle(item.id)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { alignItems: 'center', gap: space.sm, paddingVertical: space.sm },
  bigIcon: {
    width: 88,
    height: 88,
    borderRadius: radius.card + 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  title: { fontSize: 22, lineHeight: 28, fontFamily: fonts.extrabold, textAlign: 'center' },
  subtitle: { fontSize: 14, fontFamily: fonts.medium, textAlign: 'center' },
  infoRow: { flexDirection: 'row', gap: space.md },
  infoCard: { flex: 1, gap: 4 },
  infoLabel: { fontSize: 12, fontFamily: fonts.medium, marginTop: 4 },
  infoValue: { fontSize: 16, fontFamily: fonts.bold },
  section: { gap: space.sm },
  sectionTitle: { fontSize: 18, fontFamily: fonts.bold },
  description: { fontSize: 15, lineHeight: 23, fontFamily: fonts.regular },
  footer: { paddingHorizontal: space.lg, paddingTop: space.md },
  notFound: { alignItems: 'center', gap: space.md, paddingVertical: space.xl },
  notFoundText: { fontFamily: fonts.medium },
});
