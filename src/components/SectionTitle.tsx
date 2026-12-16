// ============================================================
// components/SectionTitle.tsx : titre de section + lien « Voir tout » (style Fineed)
// ============================================================
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fonts, useTheme } from '../theme';

type Props = { title: string; actionLabel?: string; onAction?: () => void };

export function SectionTitle({ title, actionLabel, onAction }: Props) {
  const t = useTheme();
  return (
    <View style={styles.row}>
      <Text style={[styles.title, { color: t.text }]}>{title}</Text>
      {actionLabel && onAction ? (
        // hitSlop agrandit la zone touchable sans changer l'apparence.
        <Pressable onPress={onAction} hitSlop={10} accessibilityRole="button">
          <Text style={[styles.action, { color: t.muted }]}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 18, fontFamily: fonts.bold },
  action: { fontSize: 14, fontFamily: fonts.medium },
});
