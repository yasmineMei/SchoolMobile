// ============================================================
// app/(auth)/_layout.tsx : groupe CONNEXION / INSCRIPTION
// ============================================================
// Groupe "(auth)" : login.tsx -> "/login", register.tsx -> "/register".
// Pas d'en-tête : ces écrans dessinent leur propre titre.
import { Stack } from 'expo-router';

import { useTheme } from '@/theme';

export default function AuthLayout() {
  const t = useTheme();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg } }} />;
}
