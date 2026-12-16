// ============================================================
// app/_layout.tsx : le layout RACINE de toute l'application
// ============================================================
// Avec Expo Router, chaque fichier du dossier `app/` est une page (une "route").
// Un fichier `_layout.tsx` ne crée pas de page : il définit comment ses pages sont
// organisées (ici : une pile, "Stack"). La navigation en pile = on avance vers une
// page de détail et on peut revenir en arrière avec la flèche de retour.
//
// Ce layout fait aussi 2 choses au démarrage :
//  1. il charge la police Inter (et garde l'écran de démarrage natif tant qu'elle charge) ;
//  2. il entoure l'app de ses "Providers" (session de l'élève, devoirs faits).
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { HomeworkProvider } from '@/context/HomeworkContext';
import { SessionProvider } from '@/context/SessionContext';
import { useTheme } from '@/theme';

// L'écran de démarrage NATIF (image définie dans app.json) reste affiché
// jusqu'à ce qu'on appelle `SplashScreen.hideAsync()`.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const t = useTheme();
  // useFonts charge les polices ; `loaded` passe à true quand c'est fini.
  // En cas d'erreur (`error`), on continue avec la police système.
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  // Tant que les polices chargent, on n'affiche rien (l'écran natif est encore visible).
  if (!loaded && !error) return null;

  return (
    // Les Providers entourent TOUTE l'app : tous les écrans peuvent utiliser
    // `useSession()` et `useHomework()`.
    <SessionProvider>
      <HomeworkProvider>
        {/* Barre d'état (heure, batterie) : texte sombre en clair, clair en sombre. */}
        <StatusBar style="auto" />
        {/* Tous les écrans de la pile dessinent leur propre en-tête (ScreenHeader,
            style Fineed) : on masque donc l'en-tête natif partout. */}
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg } }}>
          <Stack.Screen name="index" options={{ animation: 'fade' }} />
          <Stack.Screen name="(onboarding)" options={{ animation: 'fade' }} />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="profile/index" />
          <Stack.Screen name="profile/edit" />
          <Stack.Screen name="report" />
          <Stack.Screen name="announcements/index" />
          <Stack.Screen name="announcements/[id]" />
          <Stack.Screen name="homework/[id]" />
          <Stack.Screen name="grades/[subject]" />
        </Stack>
      </HomeworkProvider>
    </SessionProvider>
  );
}
