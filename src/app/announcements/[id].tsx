// ============================================================
// app/announcements/[id].tsx : DÉTAIL D'UNE ANNONCE (adresse "/announcements/a1"…)
// ============================================================
// Catégorie (pastille colorée), titre, date et heure de publication, puis le texte
// complet dans une carte. Lien inconnu : message « introuvable ».
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Badge, Button, ScreenHeader } from '@/components/ui';
import { ANNOUNCEMENT_CATEGORIES } from '@/constants/announcements';
import { announcements } from '@/data/mock';
import { fonts, radius, space, useTheme } from '@/theme';
import { formatDate } from '@/utils/format';

export default function AnnouncementDetailScreen() {
  const t = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const item = announcements.find((a) => a.id === id);

  if (!item) {
    return (
      <Screen safeTop>
        <ScreenHeader title="Annonce" />
        <Card style={styles.notFound}>
          <Ionicons name="help-circle-outline" size={36} color={t.muted} />
          <Text style={[styles.muted, { color: t.muted }]}>Cette annonce est introuvable.</Text>
          <Button label="Voir les annonces" onPress={() => router.replace('/announcements')} />
        </Card>
      </Screen>
    );
  }

  const category = ANNOUNCEMENT_CATEGORIES[item.category];
  const color = category.color(t);

  return (
    <Screen safeTop>
      <ScreenHeader title="Annonce" />

      <View style={styles.hero}>
        <View style={[styles.bigIcon, { backgroundColor: `${color}22` }]}>
          <Ionicons name={category.icon} size={36} color={color} />
        </View>
        <Badge label={category.label} color={color} />
        <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
          {item.title}
        </Text>
        <View style={styles.dateRow}>
          <Ionicons name="time-outline" size={14} color={t.muted} />
          <Text style={[styles.muted, { color: t.muted }]}>
            Publiée le {formatDate(item.date)} à {item.time}
          </Text>
        </View>
      </View>

      <Card>
        <Text style={[styles.content, { color: t.text }]}>{item.content}</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: space.sm, paddingVertical: space.sm },
  bigIcon: {
    width: 80,
    height: 80,
    borderRadius: radius.card + 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: { fontSize: 22, lineHeight: 28, fontFamily: fonts.extrabold, textAlign: 'center' },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  muted: { fontSize: 13, fontFamily: fonts.medium },
  content: { fontSize: 15, lineHeight: 24, fontFamily: fonts.regular },
  notFound: { alignItems: 'center', gap: space.md, paddingVertical: space.xl },
});
