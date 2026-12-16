// ============================================================
// components/Screen.tsx : le CONTENEUR défilant de chaque écran
// ============================================================
// - Par défaut : le contenu se place sous l'en-tête de navigation (Stack/Tabs).
// - `safeTop` : pour les écrans SANS en-tête, on ajoute la hauteur de l'encoche /
//   barre d'état (les "safe area insets") pour que rien ne passe dessous.
// - `padded={false}` : pas de marge latérale (utile pour un bandeau pleine largeur).
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBottomSpace } from '../hooks/use-bottom-space';
import { space, useTheme } from '../theme';

type Props = {
  children: ReactNode;
  safeTop?: boolean;
  padded?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({ children, safeTop = false, padded = true, contentStyle }: Props) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace(); // tient compte de la barre d'onglets flottante

  return (
    <ScrollView
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={[
        styles.content,
        padded && styles.padded,
        safeTop && { paddingTop: insets.top + space.md },
        { paddingBottom: bottomSpace },
        contentStyle,
      ]}
      // "automatic" : iOS décale le contenu sous l'en-tête. Inutile si on gère `safeTop`.
      contentInsetAdjustmentBehavior={safeTop ? 'never' : 'automatic'}
      // Un appui sur un bouton ferme le clavier ET déclenche le bouton (formulaires).
      keyboardShouldPersistTaps="handled"
      // iOS : remonte le contenu quand le clavier s'ouvre (Android le fait déjà seul).
      automaticallyAdjustKeyboardInsets
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg, paddingTop: space.lg },
  padded: { paddingHorizontal: space.lg },
});
