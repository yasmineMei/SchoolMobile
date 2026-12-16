// ============================================================
// app/(onboarding)/onboarding.tsx : ONBOARDING (adresse "/onboarding")
// ============================================================
// 3 pages qui défilent horizontalement (une page = toute la largeur de l'écran).
// En bas : « Passer » à gauche, les points de pagination, et un bouton rond sombre
// avec une flèche à droite (page suivante ; sur la dernière page : aller à la connexion).
// À la fin (ou avec « Passer »), on mémorise que l'onboarding a été vu.
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton, PageDots } from '@/components/ui';
import { useSession } from '@/context/SessionContext';
import { fonts, radius, space, useTheme, type Theme } from '@/theme';
import type { IconName } from '@/types';

// Le contenu d'une page. `tint` choisit une couleur du thème (pas de couleur en dur).
type Slide = {
  key: string;
  icon: IconName;
  title: string;
  text: string;
  tint: (t: Theme) => string;
  chips: { icon: IconName; label: string }[]; // petites étiquettes "flottantes" décoratives
};

const SLIDES: Slide[] = [
  {
    key: 'schedule',
    icon: 'calendar',
    title: 'Retrouve ton emploi du temps',
    text: 'Tes cours de la semaine, la salle et le professeur, toujours à portée de main.',
    tint: (t) => t.gradient[1],
    chips: [
      { icon: 'time-outline', label: '08:00 · Maths' },
      { icon: 'location-outline', label: 'Salle B12' },
    ],
  },
  {
    key: 'grades',
    icon: 'school',
    title: 'Suis tes notes et tes devoirs',
    text: 'Tes moyennes par matière et tous les devoirs à rendre, avec leur date limite.',
    tint: (t) => t.gradient[0],
    chips: [
      { icon: 'stats-chart-outline', label: 'Moyenne 14,2' },
      { icon: 'checkmark-circle-outline', label: 'Devoir rendu' },
    ],
  },
  {
    key: 'announcements',
    icon: 'megaphone',
    title: "Ne rate aucune annonce de l'école",
    text: 'Réunions, sorties, fermetures : toutes les nouvelles de ton établissement.',
    tint: (t) => t.gradient[2],
    chips: [
      { icon: 'notifications-outline', label: 'Nouvelle annonce' },
      { icon: 'calendar-outline', label: 'Sortie au musée' },
    ],
  },
];

export default function OnboardingScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useSession();
  // Largeur de l'écran, mise à jour si la fenêtre change (rotation, fenêtre web).
  const { width, height } = useWindowDimensions();

  const [index, setIndex] = useState(0);
  // Référence vers la liste, pour la faire défiler depuis le bouton flèche.
  const listRef = useRef<FlatList<Slide>>(null);
  const isLast = index === SLIDES.length - 1;

  const finish = () => {
    completeOnboarding();
    router.replace('/login');
  };

  const next = () => {
    if (isLast) return finish();
    listRef.current?.scrollToOffset({ offset: width * (index + 1), animated: true });
    setIndex(index + 1);
  };

  // Pendant le défilement au doigt : la page visible = position / largeur, arrondie.
  // (onScroll fonctionne aussi sur le web, contrairement à onMomentumScrollEnd.)
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const page = Math.round(e.nativeEvent.contentOffset.x / width);
    if (page !== index && page >= 0 && page < SLIDES.length) setIndex(page);
  };

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      {/* FlatList horizontale + pagingEnabled : le défilement s'arrête sur chaque page. */}
      <FlatList
        ref={listRef}
        style={styles.list}
        data={SLIDES}
        keyExtractor={(s) => s.key}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          // L'illustration prend ~40 % de la hauteur, sans dépasser 340 (petits écrans).
          <SlideView slide={item} width={width} illustrationHeight={Math.min(340, height * 0.4)} />
        )}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + space.xl }]}>
        <PageDots count={SLIDES.length} index={index} />

        <View style={styles.actions}>
          <Pressable onPress={finish} hitSlop={12} accessibilityRole="button">
            <Text style={[styles.skip, { color: t.muted }]}>Passer</Text>
          </Pressable>
          <IconButton
            icon={isLast ? 'checkmark' : 'arrow-forward'}
            accessibilityLabel={isLast ? 'Commencer' : 'Page suivante'}
            variant="dark"
            size={64}
            onPress={next}
          />
        </View>
      </View>
    </View>
  );
}

// ---------- Une page : illustration + titre + texte ----------
type SlideProps = { slide: Slide; width: number; illustrationHeight: number };

function SlideView({ slide, width, illustrationHeight }: SlideProps) {
  const t = useTheme();
  const tint = slide.tint(t);

  return (
    <View style={[styles.slide, { width }]}>
      {/* Illustration provisoire : un grand bloc coloré avec une icône et 2 étiquettes. */}
      <View style={[styles.illustration, { backgroundColor: tint, height: illustrationHeight }]}>
        <View style={[styles.iconCircle, { backgroundColor: t.card }]}>
          <Ionicons name={slide.icon} size={56} color={t.text} />
        </View>
        {slide.chips.map((c, i) => (
          <View
            key={c.label}
            style={[
              styles.chip,
              { backgroundColor: t.card, boxShadow: t.shadow },
              i === 0 ? styles.chipTopLeft : styles.chipBottomRight,
            ]}
          >
            <Ionicons name={c.icon} size={16} color={t.text} />
            <Text style={[styles.chipText, { color: t.text }]}>{c.label}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.title, { color: t.text }]}>{slide.title}</Text>
      <Text style={[styles.text, { color: t.muted }]}>{slide.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { flex: 1 },

  slide: { paddingHorizontal: space.xl, paddingTop: space.xl, gap: space.lg },
  illustration: {
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipTopLeft: { top: 36, left: 20 },
  chipBottomRight: { bottom: 36, right: 20 },
  chipText: { fontSize: 13, fontFamily: fonts.semibold },
  title: { fontSize: 30, lineHeight: 36, fontFamily: fonts.extrabold, letterSpacing: -0.5 },
  text: { fontSize: 16, lineHeight: 24, fontFamily: fonts.regular },

  footer: { paddingHorizontal: space.xl, gap: space.xl },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  skip: { fontSize: 16, fontFamily: fonts.semibold },
});
