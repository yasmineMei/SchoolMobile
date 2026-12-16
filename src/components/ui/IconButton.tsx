// ============================================================
// components/ui/IconButton.tsx : bouton ICÔNE seul (rond ou carré)
// ============================================================
// Exemples : flèche d'onboarding (rond, sombre), bouton filtre (carré, sombre),
// cloche (rond, clair) avec une pastille rouge `badge` pour les non-lus.
// `accessibilityLabel` est obligatoire : sans texte visible, c'est lui que lit
// le lecteur d'écran (accessibilité).
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { fonts, radius, useTheme } from '@/theme';
import type { IconName } from '@/types';

type Props = {
  icon: IconName;
  accessibilityLabel: string;
  onPress?: () => void;
  variant?: 'light' | 'dark' | 'primary';
  shape?: 'circle' | 'square';
  size?: number;
  badge?: number; // nombre affiché dans une pastille (masquée si 0)
  style?: StyleProp<ViewStyle>;
};

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  variant = 'light',
  shape = 'circle',
  size = 48,
  badge = 0,
  style,
}: Props) {
  const t = useTheme();

  const colors = {
    light: { bg: t.card, fg: t.text },
    dark: { bg: t.ink, fg: t.onInk },
    primary: { bg: t.primary, fg: t.onPrimary },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={6}
      style={({ pressed }) => [
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: shape === 'circle' ? size / 2 : radius.input,
          backgroundColor: colors.bg,
        },
        // Seul le bouton clair a une ombre (les boutons pleins se détachent déjà).
        variant === 'light' && { boxShadow: t.shadow },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Ionicons name={icon} size={Math.round(size * 0.46)} color={colors.fg} />
      {badge > 0 ? (
        <View style={[styles.badge, { backgroundColor: t.danger, borderColor: t.bg }]}>
          <Text style={[styles.badgeText, { color: t.onDanger }]}>
            {badge > 9 ? '9+' : badge}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 10, fontFamily: fonts.bold },
});
