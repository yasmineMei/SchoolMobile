// ============================================================
// app/profile/edit.tsx : MODIFIER LE PROFIL (adresse "/profile/edit")
// ============================================================
// Champs Nom, Classe, Téléphone, E-mail, pré-remplis avec la session.
// « Enregistrer » vérifie les champs, met à jour la session (sauvegardée sur
// l'appareil) puis revient au profil. Le n° élève et l'établissement ne sont
// pas modifiables : ils sont attribués par l'école.
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Avatar, Button, ScreenHeader, TextField } from '@/components/ui';
import { useSession } from '@/context/SessionContext';
import { fonts, space, useTheme } from '@/theme';
import { fullNameOf, initialsOf, splitFullName } from '@/utils/format';
import { emailError, nameError, phoneError, requiredError } from '@/utils/validation';

export default function EditProfileScreen() {
  const t = useTheme();
  const router = useRouter();
  const { student, updateStudent } = useSession();

  // Valeurs de départ = profil actuel.
  const [form, setForm] = useState({
    fullName: fullNameOf(student),
    className: student.className,
    phone: student.phone ?? '',
    email: student.email ?? '',
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const allErrors = {
    fullName: nameError(form.fullName),
    className: requiredError(form.className, 'ta classe'),
    phone: phoneError(form.phone),
    email: emailError(form.email),
  };
  const shown = (key: keyof typeof allErrors) => (submitted ? allErrors[key] ?? undefined : undefined);

  // Aperçu des initiales pendant la saisie du nom.
  const preview = splitFullName(form.fullName);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/profile'));

  const onSave = () => {
    setSubmitted(true);
    if (Object.values(allErrors).some(Boolean)) return;
    updateStudent({
      ...splitFullName(form.fullName),
      className: form.className.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    });
    goBack();
  };

  return (
    <Screen safeTop>
      <ScreenHeader title="Modifier le profil" onBack={goBack} />

      <View style={styles.avatar}>
        <Avatar initials={initialsOf(preview.firstName ? preview : student)} size={96} />
        <Text style={[styles.hint, { color: t.muted }]}>
          N° élève {student.studentNumber} · {student.school}
        </Text>
      </View>

      <View style={styles.form}>
        <TextField
          label="Nom complet"
          icon="person-outline"
          value={form.fullName}
          onChangeText={update('fullName')}
          error={shown('fullName')}
          autoCapitalize="words"
          autoComplete="name"
        />
        <TextField
          label="Classe"
          icon="people-outline"
          placeholder="ex. : 3e A"
          value={form.className}
          onChangeText={update('className')}
          error={shown('className')}
        />
        <TextField
          label="Téléphone"
          icon="call-outline"
          value={form.phone}
          onChangeText={update('phone')}
          error={shown('phone')}
          keyboardType="phone-pad"
          autoComplete="tel"
        />
        <TextField
          label="E-mail"
          icon="mail-outline"
          value={form.email}
          onChangeText={update('email')}
          error={shown('email')}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          returnKeyType="done"
          onSubmitEditing={onSave}
        />
      </View>

      <Button label="Enregistrer" icon="checkmark" onPress={onSave} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', gap: space.sm },
  hint: { fontSize: 13, fontFamily: fonts.medium },
  form: { gap: space.lg },
});
