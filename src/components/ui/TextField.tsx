// ============================================================
// components/ui/TextField.tsx : CHAMP DE SAISIE (style Fineed)
// ============================================================
// Fond blanc, coins très arrondis (16), ombre très légère, icône à gauche.
// - `secure` : champ mot de passe, avec un œil à droite pour afficher/masquer.
// - `error`  : message rouge sous le champ + contour rouge.
// Toutes les autres props de <TextInput> (value, onChangeText, keyboardType…)
// sont transmises telles quelles grâce au "rest" `...inputProps`.
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { fonts, radius, space, useTheme } from '@/theme';
import type { IconName } from '@/types';

type Props = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  label?: string; // petit titre au-dessus du champ
  icon?: IconName;
  secure?: boolean;
  error?: string;
};

export function TextField({ label, icon, secure = false, error, ...inputProps }: Props) {
  const t = useTheme();
  // Mot de passe masqué au départ ; l'œil inverse cette valeur.
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={[styles.label, { color: t.text }]}>{label}</Text> : null}

      <View
        style={[
          styles.field,
          {
            backgroundColor: t.input,
            boxShadow: t.shadow,
            borderColor: error ? t.danger : 'transparent',
          },
        ]}
      >
        {icon ? <Ionicons name={icon} size={20} color={t.muted} /> : null}

        <TextInput
          {...inputProps}
          secureTextEntry={secure && hidden}
          placeholderTextColor={t.placeholder}
          // outlineWidth 0 : enlève le cadre bleu du navigateur au focus (web).
          style={[styles.input, { color: t.text }]}
        />

        {secure ? (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Afficher le mot de passe' : 'Masquer le mot de passe'}
          >
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={20} color={t.muted} />
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={[styles.error, { color: t.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { fontSize: 14, fontFamily: fonts.semibold },
  field: {
    height: 56,
    borderRadius: radius.input,
    borderWidth: 1,
    paddingHorizontal: space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  input: { flex: 1, height: '100%', fontSize: 15, fontFamily: fonts.regular, outlineWidth: 0 },
  error: { fontSize: 13, fontFamily: fonts.medium },
});
