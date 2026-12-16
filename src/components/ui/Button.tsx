// ============================================================
// components/ui/Button.tsx : le BOUTON principal (forme pilule, style Fineed)
// ============================================================
// 3 variantes :
//  - "primary" : vert citron, texte NOIR gras (Se connecter, Marquer comme fait…)
//  - "dark"    : bleu-noir (Modifier, Voir…)
//  - "outline" : fond transparent + contour discret
// Pleine largeur par défaut. `disabled` grise le bouton et bloque l'appui.
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { fonts, radius, useTheme } from '@/theme';
import type { IconName } from '@/types';

type Variant = 'primary' | 'dark' | 'outline';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: IconName; // icône facultative à gauche du texte
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  fullWidth = true,
  style,
}: Props) {
  const t = useTheme();

  // Couleurs de fond / texte selon la variante (toujours issues du thème).
  const colors = {
    primary: { bg: t.primary, fg: t.onPrimary, border: t.primary },
    dark: { bg: t.ink, fg: t.onInk, border: t.ink },
    outline: { bg: 'transparent', fg: t.text, border: t.border },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: colors.bg, borderColor: colors.border },
        fullWidth ? styles.full : styles.auto,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={20} color={colors.fg} /> : null}
      <Text style={[styles.label, { color: colors.fg }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 56,
    borderRadius: radius.pill,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  full: { alignSelf: 'stretch' },
  auto: { alignSelf: 'flex-start', paddingHorizontal: 24, height: 44 },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.45 },
  label: { fontSize: 16, fontFamily: fonts.bold },
});
