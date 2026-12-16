// ============================================================
// app/(auth)/register.tsx : INSCRIPTION (adresse "/register")
// ============================================================
// Même style que la connexion : titre, 4 champs (nom, téléphone, mot de passe,
// confirmation), bouton vert « Créer mon compte » et lien vers la connexion.
// Le nom et le téléphone sont enregistrés dans le profil de l'élève (session).
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, ScreenHeader, TextField } from '@/components/ui';
import { useSession } from '@/context/SessionContext';
import { fonts, space, useTheme } from '@/theme';
import { confirmError, nameError, passwordError, phoneError } from '@/utils/validation';

export default function RegisterScreen() {
  const t = useTheme();
  const router = useRouter();
  const { register } = useSession();

  // Un seul objet d'état pour tout le formulaire.
  const [form, setForm] = useState({ fullName: '', phone: '', password: '', confirm: '' });
  const [submitted, setSubmitted] = useState(false);

  // Fonction "fabrique" : update('phone') renvoie la fonction qui modifie le champ phone.
  // `keyof typeof form` = 'fullName' | 'phone' | 'password' | 'confirm'.
  const update = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  // Toutes les erreurs, calculées depuis les valeurs actuelles.
  const allErrors = {
    fullName: nameError(form.fullName),
    phone: phoneError(form.phone),
    password: passwordError(form.password),
    confirm: confirmError(form.password, form.confirm),
  };
  // Affichées seulement après le premier essai.
  const shown = (key: keyof typeof allErrors) => (submitted ? allErrors[key] ?? undefined : undefined);

  const onSubmit = () => {
    setSubmitted(true);
    // Object.values(...).some(Boolean) : vrai si au moins une erreur existe.
    if (Object.values(allErrors).some(Boolean)) return;
    register({ fullName: form.fullName.trim(), phone: form.phone.trim() });
    router.replace('/home');
  };

  return (
    <Screen safeTop contentStyle={styles.content}>
      <ScreenHeader onBack={() => router.replace('/login')} />

      <View style={styles.header}>
        <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
          Crée ton compte ✨
        </Text>
        <Text style={[styles.subtitle, { color: t.muted }]}>
          Quelques informations et tu retrouves toute ta vie scolaire.
        </Text>
      </View>

      <View style={styles.form}>
        <TextField
          label="Nom complet"
          icon="person-outline"
          placeholder="Prénom Nom"
          value={form.fullName}
          onChangeText={update('fullName')}
          error={shown('fullName')}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
        />
        <TextField
          label="Téléphone"
          icon="call-outline"
          placeholder="07 12 34 56 78"
          value={form.phone}
          onChangeText={update('phone')}
          error={shown('phone')}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
        />
        <TextField
          label="Mot de passe"
          icon="lock-closed-outline"
          placeholder="Au moins 6 caractères"
          value={form.password}
          onChangeText={update('password')}
          error={shown('password')}
          secure
          autoCapitalize="none"
          autoComplete="new-password"
          textContentType="newPassword"
        />
        <TextField
          label="Confirmation"
          icon="shield-checkmark-outline"
          placeholder="Retape ton mot de passe"
          value={form.confirm}
          onChangeText={update('confirm')}
          error={shown('confirm')}
          secure
          autoCapitalize="none"
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="go"
          onSubmitEditing={onSubmit}
        />
      </View>

      <Button label="Créer mon compte" onPress={onSubmit} />

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: t.muted }]}>Déjà un compte ?</Text>
        <Link href="/login" replace style={[styles.link, { color: t.text }]}>
          Se connecter
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.xl, gap: space.xl },
  header: { gap: space.sm },
  title: { fontSize: 30, lineHeight: 36, fontFamily: fonts.extrabold, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, lineHeight: 22, fontFamily: fonts.regular },
  form: { gap: space.lg },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 },
  footerText: { fontSize: 14, fontFamily: fonts.regular },
  link: { fontSize: 14, fontFamily: fonts.bold, textDecorationLine: 'underline' },
});
