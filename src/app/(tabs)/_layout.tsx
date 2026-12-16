// ============================================================
// app/(tabs)/_layout.tsx : la BARRE D'ONGLETS (4 entrées, style Fineed)
// ============================================================
// Accueil · Horaires · Notes · Devoirs. Le profil n'est plus un onglet : il s'ouvre
// en touchant l'avatar (route /profile), les annonces en touchant la cloche.
//
// La barre est blanche, très arrondie et "flotte" au-dessus du contenu
// (position absolue, écartée des bords). L'onglet actif est signalé par une
// pastille vert citron derrière l'icône (icône foncée dessus, pour rester lisible).
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fonts, radius, TAB_BAR, useTheme } from '@/theme';
import type { IconName } from '@/types';

// L'icône d'un onglet : contour quand inactif, pleine + pastille quand actif.
// (Composant nommé : React affiche son nom dans les outils de débogage.)
function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const t = useTheme();
  // Ionicons propose "home" (plein) et "home-outline" (contour) : on choisit selon l'état.
  const icon = (focused ? name : `${name}-outline`) as IconName;
  return (
    <View style={[styles.iconPill, focused && { backgroundColor: t.primary }]}>
      <Ionicons name={icon} size={22} color={focused ? t.onPrimary : t.tabInactive} />
    </View>
  );
}

// Fabrique la fonction `tabBarIcon` attendue par chaque onglet.
const tabIcon = (name: string) =>
  function TabBarIcon({ focused }: { focused: boolean }) {
    return <TabIcon name={name} focused={focused} />;
  };

export default function TabsLayout() {
  const t = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: t.bg },
        headerTintColor: t.text,
        headerTitleStyle: { fontFamily: fonts.bold },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: t.bg },
        tabBarShowLabel: false, // icônes seules, comme dans Fineed
        tabBarStyle: [
          styles.bar,
          {
            backgroundColor: t.tabBar,
            boxShadow: t.shadow,
            // Au-dessus de la barre "home" de l'iPhone (insets.bottom = 0 ailleurs).
            bottom: insets.bottom + TAB_BAR.gap,
          },
        ],
        tabBarItemStyle: styles.item,
        tabBarIconStyle: styles.iconSlot,
      }}
    >
      {/* L'accueil dessine son propre en-tête (grille, titre, avatar). */}
      <Tabs.Screen
        name="home"
        options={{ title: 'Accueil', headerShown: false, tabBarIcon: tabIcon('home') }}
      />
      <Tabs.Screen
        name="schedule"
        options={{ title: 'Horaires', tabBarIcon: tabIcon('calendar') }}
      />
      <Tabs.Screen name="grades" options={{ title: 'Notes', tabBarIcon: tabIcon('school') }} />
      <Tabs.Screen name="homework" options={{ title: 'Devoirs', tabBarIcon: tabIcon('book') }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute', // la barre flotte au-dessus du contenu
    left: 16,
    right: 16,
    height: TAB_BAR.height,
    borderRadius: radius.card + 8,
    borderTopWidth: 0, // pas de trait au-dessus (style par défaut de la barre)
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: 8,
  },
  item: { height: TAB_BAR.height, justifyContent: 'center', alignItems: 'center' },
  // L'emplacement de l'icône est petit par défaut : on l'agrandit pour la pastille.
  iconSlot: { width: 56, height: 40 },
  iconPill: {
    width: 56,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
