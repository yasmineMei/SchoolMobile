// ============================================================
// components/ui/Badge.tsx : petite ÉTIQUETTE colorée non cliquable
// ============================================================
// Ex. : « Demain » (échéance d'un devoir), « Rendu », « Urgent ».
// Fond = la couleur à ~13 % d'opacité (suffixe hexadécimal "22"), texte = la couleur pleine.
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { fonts, radius } from '@/theme';
import type { IconName } from '@/types';

type Props = { label: string; color: string; icon?: IconName };

export function Badge({ label, color, icon }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: `${color}22` }]}>
      {icon ? <Ionicons name={icon} size={12} color={color} /> : null}
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  text: { fontSize: 12, fontFamily: fonts.semibold },
});
