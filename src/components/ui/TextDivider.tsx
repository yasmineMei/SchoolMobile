// ============================================================
// components/ui/TextDivider.tsx : séparateur « —— Ou continue avec —— »
// ============================================================
import { StyleSheet, Text, View } from 'react-native';

import { fonts, useTheme } from '@/theme';

export function TextDivider({ label }: { label: string }) {
  const t = useTheme();
  return (
    <View style={styles.row}>
      <View style={[styles.line, { backgroundColor: t.border }]} />
      <Text style={[styles.label, { color: t.muted }]}>{label}</Text>
      <View style={[styles.line, { backgroundColor: t.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  // StyleSheet.hairlineWidth = le trait le plus fin affichable par l'écran.
  line: { flex: 1, height: StyleSheet.hairlineWidth * 2 },
  label: { fontSize: 13, fontFamily: fonts.medium },
});
