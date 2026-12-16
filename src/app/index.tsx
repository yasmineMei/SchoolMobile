// ============================================================
// app/index.tsx : SPLASH (adresse "/"), le tout premier écran de l'app
// ============================================================
// Fond vert citron, « EcoleConnect » centré qui apparaît en fondu, puis redirection :
//  - onboarding jamais vu      -> /onboarding
//  - onboarding vu, déconnecté -> /login
//  - connecté                  -> /home (onglet Accueil)
// On attend que la session soit relue depuis le stockage (`ready`) ET un court
// délai, pour que le splash ait le temps d'être vu.
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';

import { useSession } from '@/context/SessionContext';
import { fonts, useTheme } from '@/theme';

const SPLASH_DURATION_MS = 1500;
// L'animation "native" (plus fluide) n'existe pas sur le web.
const useNativeDriver = Platform.OS !== 'web';

export default function SplashScreen() {
  const t = useTheme();
  const router = useRouter();
  const { ready, hasSeenOnboarding, isLoggedIn } = useSession();

  // Animated.Value : un nombre qu'on peut animer (ici l'opacité, de 0 à 1).
  // useState(() => …) le crée UNE seule fois et garde le même objet à chaque rendu.
  const [opacity] = useState(() => new Animated.Value(0));

  // 1) Fondu d'apparition du logo, au premier affichage.
  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver }).start();
  }, [opacity]);

  // 2) Redirection quand la session est prête et que le délai est écoulé.
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      // `replace` (et non `push`) : on ne peut pas revenir au splash avec "retour".
      if (!hasSeenOnboarding) router.replace('/onboarding');
      else if (!isLoggedIn) router.replace('/login');
      else router.replace('/home');
    }, SPLASH_DURATION_MS);
    // Nettoyage : si l'écran disparaît avant la fin, on annule le minuteur.
    return () => clearTimeout(timer);
  }, [ready, hasSeenOnboarding, isLoggedIn, router]);

  return (
    <View style={[styles.container, { backgroundColor: t.primary }]}>
      <Animated.View
        style={[
          styles.center,
          {
            opacity,
            // interpolate : quand l'opacité va de 0 à 1, la taille va de 90 % à 100 %.
            transform: [{ scale: opacity.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }],
          },
        ]}
      >
        <Text style={[styles.title, { color: t.onPrimary }]} accessibilityRole="header">
          EcoleConnect
        </Text>
        <Text style={[styles.subtitle, { color: t.onPrimary }]}>Ton école dans ta poche</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', gap: 6 },
  title: { fontSize: 38, fontFamily: fonts.extrabold, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, fontFamily: fonts.medium, opacity: 0.7 },
});
