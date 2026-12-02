import { Pressable, StyleSheet, Text, View } from 'react-native';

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
        <Text style={styles.sub}>Again</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={() => onGrade('known')}
        style={({ pressed }) => [styles.button, styles.known, disabled && styles.disabled, pressed && styles.pressed]}
      >
        <Text style={styles.label}>认识</Text>
        <Text style={styles.sub}>Good</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14, width: '100%' },
  button: { flex: 1, paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  unknown: { backgroundColor: '#E5484D' },
  known: { backgroundColor: '#2F9E6B' },
  disabled: { opacity: 0.35 },
  pressed: { opacity: 0.8 },
  label: { color: '#fff', fontSize: 20, fontWeight: '700' },
  sub: { color: '#fff', fontSize: 12, opacity: 0.85 },
});
