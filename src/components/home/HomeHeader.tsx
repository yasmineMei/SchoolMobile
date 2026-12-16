// ============================================================
// components/home/HomeHeader.tsx : EN-TÊTE de l'accueil (style Fineed)
// ============================================================
// [grille]        Accueil        [cloche] [avatar]
// - grille : décorative pour l'instant (futur menu) ;
// - cloche : ouvre les annonces, avec une pastille du nombre de nouvelles annonces ;
// - avatar : ouvre le profil.
import { StyleSheet, Text, View } from 'react-native';

import { Avatar, IconButton } from '@/components/ui';
import { fonts, space, useTheme } from '@/theme';

type Props = {
  title: string;
  initials: string;
  unread: number;
  onBellPress: () => void;
  onAvatarPress: () => void;
};

export function HomeHeader({ title, initials, unread, onBellPress, onAvatarPress }: Props) {
  const t = useTheme();

  return (
    <View style={styles.row}>
      <IconButton icon="grid-outline" accessibilityLabel="Menu" />

      <Text style={[styles.title, { color: t.text }]} accessibilityRole="header">
        {title}
      </Text>

      <View style={styles.right}>
        <IconButton
          icon="notifications-outline"
          accessibilityLabel={`Voir les annonces${unread > 0 ? ` (${unread} nouvelles)` : ''}`}
          badge={unread}
          onPress={onBellPress}
        />
        <Avatar initials={initials} size={48} onPress={onAvatarPress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  title: { flex: 1, fontSize: 20, fontFamily: fonts.bold, textAlign: 'center' },
  right: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
