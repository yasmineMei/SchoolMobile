// ============================================================
// components/ui/SearchBar.tsx : barre de RECHERCHE + bouton FILTRE sombre carré
// ============================================================
// Reprend TextField (icône loupe) et ajoute à droite le bouton filtre de Fineed.
// `filterActive` : le bouton passe en vert citron quand les filtres sont ouverts.
import { StyleSheet, View } from 'react-native';

import { space } from '@/theme';
import { IconButton } from './IconButton';
import { TextField } from './TextField';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
  filterActive?: boolean;
};

export function SearchBar({ value, onChangeText, placeholder, onFilterPress, filterActive }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.flex}>
        <TextField
          icon="search-outline"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder ?? 'Rechercher…'}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel="Rechercher"
        />
      </View>
      {onFilterPress ? (
        <IconButton
          icon="options-outline"
          accessibilityLabel="Filtres"
          variant={filterActive ? 'primary' : 'dark'}
          shape="square"
          size={56}
          onPress={onFilterPress}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  flex: { flex: 1 },
});
