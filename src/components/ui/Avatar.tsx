// ============================================================
// components/ui/Avatar.tsx : AVATAR rond avec les initiales de l'élève
// ============================================================
// - `onPress` : rend l'avatar touchable (ex. : ouvrir le profil depuis l'accueil).
// - `ring` : ajoute un anneau couleur de fond, pour que l'avatar "chevauche"
//   proprement le bandeau dégradé du profil.
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fonts, useTheme } from '@/theme';

type Props = { initials: string; size?: number; onPress?: () => void; ring?: boolean };

export function Avatar({ initials, size = 48, onPress, ring = false }: Props) {
  const t = useTheme();
  const circle = (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: t.primary },
        ring && { borderWidth: Math.max(3, size / 24), borderColor: t.bg },
      ]}
    >
      <Text style={[styles.initials, { color: t.onPrimary, fontSize: size * 0.36 }]}>
        {initials}
      </Text>
    </View>
  );

  if (!onPress) return circle;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Ouvrir mon profil"
      hitSlop={6}
      style={({ pressed }) => pressed && styles.pressed}
    >
      {circle}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  initials: { fontFamily: fonts.bold },
  pressed: { opacity: 0.75 },
});
