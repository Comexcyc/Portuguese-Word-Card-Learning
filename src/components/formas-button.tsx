import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts, radii } from '@/theme';

type Props = {
  onPress: () => void;
};

/** Soft optional entry to the variants screen — only rendered when curated forms exist. */
export function FormasButton({ onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="查看词形变体"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>变体 · Formas</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: radii.sm,
    backgroundColor: colors.custardSoft,
    borderWidth: 1.5,
    borderColor: colors.custard,
  },
  pressed: { backgroundColor: colors.custard, transform: [{ scale: 0.97 }] },
  label: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.caramel },
});
