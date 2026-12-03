import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GRADES } from '@/lib/grades';
import { colors, fonts, radii } from '@/theme';
import type { Grade } from '@/types/word';

type Props = {
  disabled?: boolean;
  onGrade: (grade: Grade) => void;
};

const TONES: Record<Grade, { bg: string; edge: string }> = {
  again: { bg: colors.coral, edge: '#C24A35' },
  hard: { bg: '#E59A36', edge: '#B86F1A' },
  good: { bg: colors.sea, edge: '#0F7A6A' },
  easy: { bg: colors.azulejo, edge: colors.azulejoDeep },
};

export function GradeButtons({ disabled, onGrade }: Props) {
  return (
    <View style={styles.row}>
      {GRADES.map(({ grade, zh, sub }) => (
        <Pressable
          key={grade}
          accessibilityRole="button"
          accessibilityLabel={`${zh} ${sub}`}
          disabled={disabled}
          onPress={() => onGrade(grade)}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: TONES[grade].bg, borderBottomColor: TONES[grade].edge },
            disabled && styles.disabled,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
            {zh}
          </Text>
          <Text style={styles.sub} numberOfLines={1}>
            {sub}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, width: '100%' },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 2,
    borderRadius: radii.md,
    alignItems: 'center',
    borderBottomWidth: 4,
  },
  disabled: { opacity: 0.4 },
  pressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  label: { color: '#fff', fontSize: 17, fontFamily: fonts.display },
  sub: { color: '#fff', fontSize: 11, fontFamily: fonts.bodyMedium, opacity: 0.92 },
});
