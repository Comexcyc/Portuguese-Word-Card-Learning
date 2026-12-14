import { Pressable, StyleSheet, Text } from 'react-native';

import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';

type Props = {
  onPress: () => void;
};

/** Soft optional entry to the variants screen — only rendered when curated forms exist. */
export function FormasButton({ onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="查看词形变体"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.custardSoft, borderColor: colors.custard },
        pressed && { backgroundColor: colors.custard, transform: [{ scale: 0.97 }] },
      ]}
    >
      <Text style={[styles.label, { color: colors.caramel }]}>变体 · Formas</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: radii.sm,
    borderWidth: 1.5,
  },
  label: { fontFamily: fonts.bodyBold, fontSize: 14 },
});
