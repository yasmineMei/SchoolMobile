// ============================================================
// components/Card.tsx : la CARTE de base (style Fineed)
// ============================================================
// Fond blanc (t.card), coins très arrondis (20), pas de bordure, ombre douce.
// Si on lui donne `onPress`, la carte devient touchable (elle s'éclaircit à l'appui).
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, space, useTheme } from '../theme';

type Props = {
  children: ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function Card({ children, onPress, style, accessibilityLabel }: Props) {
  const t = useTheme();
  // `boxShadow` accepte une valeur CSS ("0px 4px 16px rgba(...)") sur iOS, Android et web.
  const base = [styles.card, { backgroundColor: t.card, boxShadow: t.shadow }, style];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [...base, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={base}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.card, padding: space.lg },
  pressed: { opacity: 0.75 },
});
