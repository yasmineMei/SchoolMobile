// ============================================================
// app/profile/index.tsx : PROFIL (adresse "/profile"), style Fineed
// ============================================================
// On l'ouvre en touchant l'avatar de l'accueil. De haut en bas :
//  1. bandeau dégradé (rose, bleu, orange) avec bouton retour et bouton « Modifier »
//  2. avatar rond qui CHEVAUCHE le bandeau, nom, classe et établissement
//  3. « À propos » : les informations de l'élève
//  4. « Matières » : une icône par matière (touche = détail de la matière)
//  5. « Mon bulletin » : carte qui ouvre /report (équivalent du CV de Fineed)
//  6. « Dernières notes »
//  7. bouton « Se déconnecter »
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/Card';
import { GradeRow } from '@/components/GradeRow';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { Avatar, Button, IconButton } from '@/components/ui';
import { subjectIcon } from '@/constants/subjects';
import { useSession } from '@/context/SessionContext';
import { grades, subjects } from '@/data/mock';
import { fonts, radius, space, useTheme } from '@/theme';
import type { IconName } from '@/types';
import { fullNameOf, initialsOf } from '@/utils/format';
import { formatAverage, overallAverage } from '@/utils/grades';

const BANNER_HEIGHT = 150; // hauteur du bandeau (sans la barre d'état)
const AVATAR_SIZE = 112;

export default function ProfileScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { student, signOut } = useSession();

  // Les 3 notes les plus récentes ([...grades] : copie, car sort() modifie le tableau).
  const latestGrades = [...grades].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  // Lignes « À propos » : icône + libellé + valeur (les champs vides sont ignorés).
  const about: { icon: IconName; label: string; value?: string }[] = [
    { icon: 'people-outline', label: 'Classe', value: student.className },
    { icon: 'business-outline', label: 'Établissement', value: student.school },
    { icon: 'id-card-outline', label: 'N° élève', value: student.studentNumber },
    { icon: 'call-outline', label: 'Téléphone', value: student.phone },
    { icon: 'mail-outline', label: 'E-mail', value: student.email },
  ];

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  const onSignOut = () => {
    signOut();
    router.replace('/login');
  };

  return (
    // padded={false} : le bandeau va d'un bord à l'autre ; les sections ont leur propre marge.
    <Screen padded={false} contentStyle={styles.page}>
      {/* ---------- 1. Bandeau dégradé ---------- */}
      {/* LinearGradient : un fond qui passe d'une couleur à l'autre (de gauche à droite ici). */}
      <LinearGradient
        colors={t.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.banner, { height: BANNER_HEIGHT + insets.top, paddingTop: insets.top + space.md }]}
      >
        <IconButton icon="chevron-back" accessibilityLabel="Retour" onPress={goBack} />
        <IconButton
          icon="create-outline"
          accessibilityLabel="Modifier le profil"
          variant="dark"
          onPress={() => router.push('/profile/edit')}
        />
      </LinearGradient>

      {/* ---------- 2. Avatar qui chevauche + identité ---------- */}
      <View style={styles.identity}>
        {/* Marge négative : l'avatar remonte de la moitié de sa taille sur le bandeau. */}
        <View style={styles.avatarWrap}>
          <Avatar initials={initialsOf(student)} size={AVATAR_SIZE} ring />
        </View>
        <Text style={[styles.name, { color: t.text }]} accessibilityRole="header">
          {fullNameOf(student)}
        </Text>
        <Text style={[styles.subtitle, { color: t.muted }]}>
          {student.className} · {student.school}
        </Text>
        <View style={[styles.averagePill, { backgroundColor: t.primary }]}>
          <Text style={[styles.averageText, { color: t.onPrimary }]}>
            Moyenne générale {formatAverage(overallAverage(grades, subjects))}/20
          </Text>
        </View>
      </View>

      <View style={styles.sections}>
        {/* ---------- 3. À propos ---------- */}
        <View style={styles.section}>
          <SectionTitle title="À propos" />
          <Card style={styles.about}>
            {about
              .filter((row) => row.value)
              .map((row) => (
                <View key={row.label} style={styles.aboutRow}>
                  <View style={[styles.aboutIcon, { backgroundColor: t.bg }]}>
                    <Ionicons name={row.icon} size={18} color={t.text} />
                  </View>
                  <Text style={[styles.aboutLabel, { color: t.muted }]}>{row.label}</Text>
                  <Text numberOfLines={1} style={[styles.aboutValue, { color: t.text }]}>
                    {row.value}
                  </Text>
                </View>
              ))}
          </Card>
        </View>

        {/* ---------- 4. Matières (icônes) ---------- */}
        <View style={styles.section}>
          <SectionTitle
            title="Matières"
            actionLabel="Voir tout"
            onAction={() => router.navigate('/grades')}
          />
          <View style={styles.subjects}>
            {subjects.map((s) => (
              <Pressable
                key={s.id}
                onPress={() =>
                  router.push({ pathname: '/grades/[subject]', params: { subject: s.id } })
                }
                accessibilityRole="button"
                accessibilityLabel={s.name}
                style={({ pressed }) => [styles.subject, pressed && styles.pressed]}
              >
                <View style={[styles.subjectIcon, { backgroundColor: `${s.color}22` }]}>
                  <Ionicons name={subjectIcon(s.id)} size={26} color={s.color} />
                </View>
                <Text numberOfLines={1} style={[styles.subjectName, { color: t.text }]}>
                  {s.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* ---------- 5. Mon bulletin ---------- */}
        <View style={styles.section}>
          <SectionTitle title="Mon bulletin" />
          <Card style={styles.report}>
            <View style={[styles.reportIcon, { backgroundColor: `${t.danger}22` }]}>
              <Ionicons name="document-text-outline" size={24} color={t.danger} />
            </View>
            <View style={styles.flex}>
              <Text style={[styles.reportTitle, { color: t.text }]}>Bulletin scolaire</Text>
              <Text style={[styles.reportMeta, { color: t.muted }]}>
                Moyennes, informations, devoirs rendus
              </Text>
            </View>
            <Button
              label="Voir"
              variant="dark"
              fullWidth={false}
              onPress={() => router.push('/report')}
            />
          </Card>
        </View>

        {/* ---------- 6. Dernières notes ---------- */}
        <View style={styles.section}>
          <SectionTitle
            title="Dernières notes"
            actionLabel="Voir tout"
            onAction={() => router.navigate('/grades')}
          />
          {latestGrades.map((g) => (
            <GradeRow key={g.id} grade={g} />
          ))}
        </View>

        {/* ---------- 7. Déconnexion ---------- */}
        <Button label="Se déconnecter" icon="log-out-outline" variant="outline" onPress={onSignOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  page: { paddingTop: 0 },
  banner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: space.lg,
  },
  identity: { alignItems: 'center', gap: 4, paddingHorizontal: space.lg },
  avatarWrap: { marginTop: -(AVATAR_SIZE / 2) - space.lg, marginBottom: space.sm },
  name: { fontSize: 24, fontFamily: fonts.extrabold, textAlign: 'center' },
  subtitle: { fontSize: 14, fontFamily: fonts.medium, textAlign: 'center' },
  averagePill: {
    marginTop: space.sm,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  averageText: { fontSize: 13, fontFamily: fonts.bold },

  sections: { paddingHorizontal: space.lg, gap: space.xl },
  section: { gap: space.md },
  flex: { flex: 1 },
  pressed: { opacity: 0.7 },

  about: { gap: space.md },
  aboutRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  aboutIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutLabel: { flex: 1, fontSize: 14, fontFamily: fonts.medium },
  aboutValue: { flexShrink: 1, fontSize: 14, fontFamily: fonts.semibold },

  subjects: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  subject: { width: 72, alignItems: 'center', gap: 6 },
  subjectIcon: {
    width: 60,
    height: 60,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subjectName: { fontSize: 12, fontFamily: fonts.semibold, textAlign: 'center' },

  report: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  reportIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportTitle: { fontSize: 15, fontFamily: fonts.bold },
  reportMeta: { fontSize: 12, fontFamily: fonts.regular },
});
