// ============================================================
// components/AnnouncementRow.tsx : une ligne d'ANNONCE (« Notifications » de Fineed)
// ============================================================
// [icône de catégorie]  Titre de l'annonce           08:30
//                       Début du texte…
// Un appui ouvre le détail de l'annonce.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ANNOUNCEMENT_CATEGORIES } from '@/constants/announcements';
import { fonts, space, useTheme } from '@/theme';
import type { Announcement } from '@/types';
import { Card } from './Card';

export function AnnouncementRow({ announcement }: { announcement: Announcement }) {
  const t = useTheme();
  const router = useRouter();
  const category = ANNOUNCEMENT_CATEGORIES[announcement.category];
  const color = category.color(t);

  return (
    <Card
      onPress={() =>
        router.push({ pathname: '/announcements/[id]', params: { id: announcement.id } })
      }
      accessibilityLabel={`${category.label} : ${announcement.title}, à ${announcement.time}`}
      style={styles.row}
    >
      <View style={[styles.icon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={category.icon} size={22} color={color} />
      </View>

      <View style={styles.flex}>
        <View style={styles.titleRow}>
          <Text numberOfLines={1} style={[styles.title, { color: t.text }]}>
            {announcement.title}
          </Text>
          <Text style={[styles.time, { color: t.muted }]}>{announcement.time}</Text>
        </View>
        <Text numberOfLines={2} style={[styles.preview, { color: t.muted }]}>
          {announcement.content}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md },
  icon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1, gap: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  title: { flex: 1, fontSize: 15, fontFamily: fonts.semibold },
  time: { fontSize: 12, fontFamily: fonts.medium },
  preview: { fontSize: 13, lineHeight: 19, fontFamily: fonts.regular },
});
