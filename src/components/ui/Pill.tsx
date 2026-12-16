// ============================================================
// components/ui/Pill.tsx : PASTILLE sélectionnable (jours, filtres)
// ============================================================
// Active = fond sombre (t.ink) ; inactive = fond carte avec ombre légère.
import { Pressable, StyleSheet, Text } from 'react-native';

import { fonts, radius, useTheme } from '@/theme';

type Props = { label: string; active?: boolean; onPress?: () => void };

export function Pill({ label, active = false, onPress }: Props) {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      // accessibilityState : le lecteur d'écran annonce « sélectionné ».
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.pill,
        active
          ? { backgroundColor: t.ink }
          : { backgroundColor: t.card, boxShadow: t.shadow },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, { color: active ? t.onInk : t.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { borderRadius: radius.pill, paddingHorizontal: 18, paddingVertical: 10 },
  pressed: { opacity: 0.75 },
  label: { fontSize: 14, fontFamily: fonts.semibold },
});
