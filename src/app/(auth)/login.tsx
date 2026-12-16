// ============================================================
// app/(auth)/login.tsx : CONNEXION (adresse "/login")
// ============================================================
// Titre « Content de te revoir ! », champ e-mail / n° élève, mot de passe
// (afficher/masquer), « Mot de passe oublié ? », bouton vert « Se connecter »,
// séparateur « Ou continue avec », boutons ronds Google / Instagram / Twitter
// (décoratifs) et lien vers l'inscription.
//
// Pas de serveur : tout e-mail (ou n° élève) au bon format + un mot de passe
// d'au moins 6 caractères sont acceptés.
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, SocialButton, TextDivider, TextField } from '@/components/ui';
import { useSession } from '@/context/SessionContext';
import { fonts, space, useTheme } from '@/theme';
import { identifierError, passwordError } from '@/utils/validation';

export default function LoginScreen() {
  const t = useTheme();
  const router = useRouter();
  const { signIn, student } = useSession();

  // Valeurs des champs. On pré-remplit l'e-mail s'il est connu (reconnexion).
  const [identifier, setIdentifier] = useState(student.email ?? '');
  const [password, setPassword] = useState('');
  // Les erreurs ne s'affichent qu'après un premier essai, puis se mettent à jour en direct.
  const [submitted, setSubmitted] = useState(false);
  // Petit message pour les boutons pas encore branchés (Alert ne marche pas sur le web).
  const [info, setInfo] = useState<string | null>(null);

  // Erreurs "dérivées" : recalculées à chaque rendu à partir des valeurs.
  const errors = {
    identifier: submitted ? identifierError(identifier) : null,
    password: submitted ? passwordError(password) : null,
  };

  const onSubmit = () => {
    setSubmitted(true);
    if (identifierError(identifier) || passwordError(password)) return;
    signIn(identifier);
    router.replace('/home');
  };

  const soon = (what: string) => setInfo(`${what} : bientôt disponible.`);

  return (
    <Screen safeTop contentStyle={styles.content}>
      {/* ---------- Titre ---------- */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
          Content de te revoir ! 👋
        </Text>
        <Text style={[styles.subtitle, { color: t.muted }]}>
          Connecte-toi pour retrouver tes cours, tes notes et tes devoirs.
        </Text>
      </View>

      {/* ---------- Formulaire ---------- */}
      <View style={styles.form}>
        <TextField
          label="E-mail ou n° élève"
          icon="mail-outline"
          placeholder="prenom.nom@ecole.fr"
          value={identifier}
          onChangeText={setIdentifier}
          error={errors.identifier ?? undefined}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="username"
          returnKeyType="next"
        />
        <TextField
          label="Mot de passe"
          icon="lock-closed-outline"
          placeholder="Ton mot de passe"
          value={password}
          onChangeText={setPassword}
          error={errors.password ?? undefined}
          secure
          autoCapitalize="none"
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={onSubmit}
        />

        <Pressable
          onPress={() => soon('Réinitialisation du mot de passe')}
          hitSlop={8}
          accessibilityRole="button"
          style={styles.forgot}
        >
          <Text style={[styles.link, { color: t.text }]}>Mot de passe oublié ?</Text>
        </Pressable>
      </View>

      <Button label="Se connecter" onPress={onSubmit} />

      {info ? <Text style={[styles.info, { color: t.muted }]}>{info}</Text> : null}

      {/* ---------- Connexion sociale (décorative) ---------- */}
      <TextDivider label="Ou continue avec" />
      <View style={styles.socials}>
        <SocialButton icon="logo-google" name="Google" onPress={() => soon('Google')} />
        <SocialButton icon="logo-instagram" name="Instagram" onPress={() => soon('Instagram')} />
        <SocialButton icon="logo-twitter" name="Twitter" onPress={() => soon('Twitter')} />
      </View>

      {/* ---------- Lien vers l'inscription ---------- */}
      {/* <Link> : un lien de navigation Expo Router ; `replace` évite d'empiler les écrans. */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: t.muted }]}>Pas encore de compte ?</Text>
        <Link href="/register" replace style={[styles.link, { color: t.text }]}>
          S’inscrire
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.xl, gap: space.xl },
  header: { gap: space.sm, marginTop: space.xl },
  title: { fontSize: 30, lineHeight: 36, fontFamily: fonts.extrabold, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, lineHeight: 22, fontFamily: fonts.regular },
  form: { gap: space.lg },
  forgot: { alignSelf: 'flex-end' },
  link: { fontSize: 14, fontFamily: fonts.bold, textDecorationLine: 'underline' },
  info: { fontSize: 13, fontFamily: fonts.medium, textAlign: 'center' },
  socials: { flexDirection: 'row', justifyContent: 'center', gap: space.lg },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 },
  footerText: { fontSize: 14, fontFamily: fonts.regular },
});
