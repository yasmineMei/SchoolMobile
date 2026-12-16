// ============================================================
// app/(onboarding)/_layout.tsx : groupe de l'ONBOARDING
// ============================================================
// Les parenthèses de "(onboarding)" créent un GROUPE : il range les fichiers
// sans ajouter de segment à l'adresse (onboarding.tsx -> "/onboarding").
import { Stack } from 'expo-router';

import { useTheme } from '@/theme';

export default function OnboardingLayout() {
  const t = useTheme();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg } }} />;
}
