// ============================================================
// components/ui/ScreenHeader.tsx : EN-TÊTE personnalisé (retour + titre + action)
// ============================================================
// Pour les écrans qui masquent l'en-tête de navigation et dessinent le leur,
// comme Fineed : bouton rond « retour » à gauche, titre centré, action à droite.
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fonts, useTheme } from '@/theme';
import { IconButton } from './IconButton';

type Props = {
  title?: string;
  onBack?: () => void; // par défaut : revenir à l'écran précédent
  showBack?: boolean;
  right?: ReactNode; // ex. : <IconButton icon="create-outline" … />
};

const SIDE = 48; // largeur réservée de chaque côté pour garder le titre centré

export function ScreenHeader({ title, onBack, showBack = true, right }: Props) {
  const t = useTheme();
  const router = useRouter();

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {showBack ? (
          <IconButton
            icon="chevron-back"
            accessibilityLabel="Retour"
            // Sans écran précédent (lien direct, rechargement web) : retour à l'accueil.
            onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/home')))}
          />
        ) : null}
      </View>
      <Text numberOfLines={1} style={[styles.title, { color: t.text }]}>
        {title}
      </Text>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  side: { width: SIDE },
  right: { alignItems: 'flex-end' },
  title: { flex: 1, textAlign: 'center', fontSize: 18, fontFamily: fonts.bold },
});
