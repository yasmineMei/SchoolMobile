// ============================================================
// app/(tabs)/home.tsx : ACCUEIL (adresse "/home"), style Fineed
// ============================================================
// De haut en bas :
//  1. en-tête : grille · « Accueil » · cloche (annonces) · avatar (profil)
//  2. salutation + date du jour
//  3. barre de recherche + bouton filtre sombre (recherche dans matières ET devoirs)
//  4. « Mes matières » : carrousel horizontal de cartes pastel
//  5. « Prochain cours » : la grande carte sombre
//  6. « Devoirs récents » : liste de cartes avec pastille d'échéance
// Pendant une recherche (ou un filtre), la carte « Prochain cours » est masquée
// et les deux listes n'affichent que les résultats.
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/Card';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HomeworkPreview } from '@/components/home/HomeworkPreview';
import { NextLessonCard } from '@/components/home/NextLessonCard';
import { SubjectCard } from '@/components/home/SubjectCard';
import { SectionTitle } from '@/components/SectionTitle';
import { Pill, SearchBar } from '@/components/ui';
import { useHomework } from '@/context/HomeworkContext';
import { useSession } from '@/context/SessionContext';
import { announcements, getSubject, grades, homework, lessons, subjects } from '@/data/mock';
import { useBottomSpace } from '@/hooks/use-bottom-space';
import { useNow } from '@/hooks/use-now';
import { fonts, space, useTheme } from '@/theme';
import { initialsOf, matchesSearch } from '@/utils/format';
import { subjectAverage } from '@/utils/grades';
import { capitalize, daysUntil, formatLongDate, getNextLesson } from '@/utils/time';

// Les filtres proposés par le bouton filtre.
type Filter = 'all' | 'subjects' | 'homework' | 'todo';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Tout' },
  { key: 'subjects', label: 'Matières' },
  { key: 'homework', label: 'Devoirs' },
  { key: 'todo', label: 'À faire' },
];

// Nombre de devoirs montrés sur l'accueil hors recherche (« Tout voir » pour le reste).
const PREVIEW_COUNT = 3;

export default function HomeScreen() {
  const t = useTheme();
  const router = useRouter();
  const now = useNow();
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace(); // laisse la place à la barre d'onglets flottante
  const { isDone } = useHomework();
  const { student } = useSession();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [showFilters, setShowFilters] = useState(false);
  const searching = query.trim() !== '' || filter !== 'all';

  // ---------- Données dérivées (recalculées à chaque rendu) ----------
  const next = getNextLesson(lessons, now);

  // Nouvelles annonces = publiées ces 7 derniers jours (daysUntil est NÉGATIF pour le passé).
  const unread = announcements.filter((a) => {
    const d = daysUntil(a.date, now);
    return d <= 0 && d >= -7;
  }).length;

  // Matières qui correspondent à la recherche (nom ou professeur).
  const visibleSubjects = subjects.filter((s) => matchesSearch(query, s.name, s.teacher));

  // Devoirs qui correspondent à la recherche (titre, description ou nom de la matière),
  // triés par date limite (la plus proche d'abord).
  const matchingHomework = homework
    .filter((h) =>
      matchesSearch(query, h.title, h.description, getSubject(h.subjectId)?.name ?? ''),
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const pending = matchingHomework.filter((h) => !isDone(h.id));

  // Quels devoirs afficher selon la situation.
  let visibleHomework = pending.slice(0, PREVIEW_COUNT); // accueil "normal"
  if (filter === 'todo') visibleHomework = pending;
  else if (searching) visibleHomework = matchingHomework; // recherche : faits compris

  const showSubjects = filter === 'all' || filter === 'subjects';
  const showHomework = filter !== 'subjects';
  const nothingFound =
    searching &&
    (!showSubjects || visibleSubjects.length === 0) &&
    (!showHomework || visibleHomework.length === 0);

  return (
    <ScrollView
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + space.md, paddingBottom: bottomSpace },
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* ---------- 1. En-tête ---------- */}
      <HomeHeader
        title="Accueil"
        initials={initialsOf(student)}
        unread={unread}
        onBellPress={() => router.push('/announcements')}
        onAvatarPress={() => router.push('/profile')}
      />

      {/* ---------- 2. Salutation ---------- */}
      <View style={styles.greeting}>
        <Text style={[styles.date, { color: t.muted }]}>{capitalize(formatLongDate(now))}</Text>
        <Text style={[styles.hello, { color: t.text }]}>Bonjour {student.firstName} 👋</Text>
      </View>

      {/* ---------- 3. Recherche + filtres ---------- */}
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Rechercher une matière, un devoir…"
        filterActive={showFilters || filter !== 'all'}
        onFilterPress={() => setShowFilters((v) => !v)}
      />
      {showFilters ? (
        // ScrollView horizontale : les pastilles défilent si l'écran est étroit.
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.pills}
        >
          {FILTERS.map((f) => (
            <Pill
              key={f.key}
              label={f.label}
              active={f.key === filter}
              onPress={() => setFilter(f.key)}
            />
          ))}
        </ScrollView>
      ) : null}

      {nothingFound ? (
        <Card style={styles.empty}>
          <Text style={[styles.emptyText, { color: t.muted }]}>
            Aucun résultat{query.trim() ? ` pour « ${query.trim()} »` : ''}.
          </Text>
        </Card>
      ) : null}

      {/* ---------- 4. Mes matières (carrousel) ---------- */}
      {showSubjects && visibleSubjects.length > 0 ? (
        <View style={styles.section}>
          <SectionTitle
            title="Mes matières"
            actionLabel="Voir tout"
            onAction={() => router.navigate('/grades')}
          />
          {/* Marge négative (bleed) : le carrousel va jusqu'aux bords de l'écran. */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bleed}
            contentContainerStyle={styles.carousel}
          >
            {visibleSubjects.map((s) => (
              <SubjectCard key={s.id} subject={s} average={subjectAverage(grades, s.id)} />
            ))}
          </ScrollView>
        </View>
      ) : null}

      {/* ---------- 5. Prochain cours ---------- */}
      {!searching ? (
        <View style={styles.section}>
          <SectionTitle
            title="Prochain cours"
            actionLabel="Emploi du temps"
            onAction={() => router.navigate('/schedule')}
          />
          <NextLessonCard next={next} now={now} onPress={() => router.navigate('/schedule')} />
        </View>
      ) : null}

      {/* ---------- 6. Devoirs récents ---------- */}
      {showHomework && (!searching || visibleHomework.length > 0) ? (
        <View style={styles.section}>
          <SectionTitle
            title={searching ? 'Devoirs' : 'Devoirs récents'}
            actionLabel="Tout voir"
            onAction={() => router.navigate('/homework')}
          />
          <HomeworkPreview items={visibleHomework} now={now} />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.lg, gap: space.xl - 4 },
  greeting: { gap: 2 },
  date: { fontSize: 13, fontFamily: fonts.semibold, textTransform: 'uppercase', letterSpacing: 0.5 },
  hello: { fontSize: 26, fontFamily: fonts.extrabold, letterSpacing: -0.3 },
  section: { gap: space.md },
  // "bleed" : annule la marge de la page pour aller d'un bord à l'autre.
  bleed: { marginHorizontal: -space.lg },
  pills: { paddingHorizontal: space.lg, gap: space.sm, paddingVertical: 2 },
  carousel: { paddingHorizontal: space.lg, gap: space.md, paddingVertical: 4 },
  empty: { alignItems: 'center', paddingVertical: space.xl },
  emptyText: { fontFamily: fonts.medium },
});
