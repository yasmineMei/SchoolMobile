// ============================================================
// components/ui/PageDots.tsx : les POINTS de pagination de l'onboarding
// ============================================================
// Le point de la page active est allongé et sombre, les autres sont petits et clairs.
import { StyleSheet, View } from 'react-native';

import { radius, useTheme } from '@/theme';

type Props = { count: number; index: number };

export function PageDots({ count, index }: Props) {
  const t = useTheme();
  return (
    <View style={styles.row} accessibilityLabel={`Page ${index + 1} sur ${count}`}>
      {/* Array.from({ length: 3 }) crée un tableau [undefined ×3] pour boucler 3 fois. */}
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === index ? { width: 24, backgroundColor: t.ink } : { backgroundColor: t.border },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
});
