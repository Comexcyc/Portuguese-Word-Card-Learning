import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radii } from '@/theme';
import type { Grade } from '@/types/word';

type Props = {
  disabled?: boolean;
  onGrade: (grade: Grade) => void;
};

export function GradeButtons({ disabled, onGrade }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={() => onGrade('unknown')}
        style={({ pressed }) => [styles.button, styles.unknown, disabled && styles.disabled, pressed && styles.pressed]}
      >
        <Text style={styles.label}>不认识</Text>
        <Text style={styles.sub}>Ainda não · Again</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={() => onGrade('known')}
        style={({ pressed }) => [styles.button, styles.known, disabled && styles.disabled, pressed && styles.pressed]}
      >
        <Text style={styles.label}>认识</Text>
        <Text style={styles.sub}>Já sei · Good</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14, width: '100%' },
  button: { flex: 1, paddingVertical: 16, borderRadius: radii.md, alignItems: 'center', borderBottomWidth: 4 },
  unknown: { backgroundColor: colors.coral, borderBottomColor: '#C24A35' },
  known: { backgroundColor: colors.sea, borderBottomColor: '#0F7A6A' },
  disabled: { opacity: 0.4 },
  pressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  label: { color: '#fff', fontSize: 22, fontFamily: fonts.display },
  sub: { color: '#fff', fontSize: 12, fontFamily: fonts.bodyMedium, opacity: 0.92 },
});
