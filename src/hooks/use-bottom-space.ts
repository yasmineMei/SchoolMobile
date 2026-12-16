// ============================================================
// hooks/use-bottom-space.ts : marge à laisser SOUS le contenu d'un écran défilant
// ============================================================
// La barre d'onglets "flotte" au-dessus du contenu (position absolue) : sans marge,
// le bas de la page passerait dessous. Ce hook renvoie la bonne marge :
//  - dans un onglet : hauteur de la barre + son écart avec le bord + zone de sécurité ;
//  - ailleurs : seulement la zone de sécurité (barre "home" de l'iPhone).
import { BottomTabBarHeightContext } from 'expo-router/js-tabs';
import { useContext } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { space, TAB_BAR } from '@/theme';

export function useBottomSpace(): number {
  const insets = useSafeAreaInsets();
  // useContext (et non useBottomTabBarHeight) : renvoie undefined hors des onglets
  // au lieu de provoquer une erreur.
  const tabBarHeight = useContext(BottomTabBarHeightContext);

  if (tabBarHeight) return insets.bottom + TAB_BAR.gap + tabBarHeight + space.lg;
  return insets.bottom + space.xxl;
}
