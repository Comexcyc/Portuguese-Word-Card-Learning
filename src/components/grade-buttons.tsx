import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GRADES } from '@/lib/grades';
import { colors, fonts, radii, shadow } from '@/theme';
import type { Grade } from '@/types/word';

type Props = {
  disabled?: boolean;
  onGrade: (grade: Grade) => void;
};

type Tone = {
  bg: string;
  border: string;
  label: string;
  sub: string;
  mark: string;
};

/** Soft pastel chips — coral custard sea azulejo, hardest → easiest. */
const TONES: Record<Grade, Tone> = {
  again: {
    bg: colors.coralSoft,
    border: '#F2B8AB',
    label: '#D44E3A',
    sub: '#B85A48',
    mark: '↻',
  },
  hard: {
    bg: colors.custardSoft,
    border: '#EFD48A',
    label: colors.caramel,
    sub: '#A86A2E',
    mark: '~',
  },
  good: {
    bg: colors.seaSoft,
    border: '#9FD9CE',
    label: '#0F8A78',
    sub: '#2A7A6C',
    mark: '✓',
  },
  easy: {
    bg: colors.azulejoSoft,
    border: '#B7CBE8',
    label: colors.azulejo,
    sub: colors.azulejoDeep,
    mark: '★',
  },
};

export function GradeButtons({ disabled, onGrade }: Props) {
  return (
    <View style={styles.row}>
      {GRADES.map(({ grade, zh, sub }) => {
        const tone = TONES[grade];
        return (
          <Pressable
            key={grade}
            accessibilityRole="button"
            accessibilityLabel={`${zh} ${sub}`}
            disabled={disabled}
            onPress={() => onGrade(grade)}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: tone.bg,
                borderColor: tone.border,
              },
              disabled && styles.disabled,
              pressed && !disabled && styles.pressed,
            ]}
          >
            <Text style={[styles.mark, { color: tone.label }]}>{tone.mark}</Text>
            <Text
              style={[styles.label, { color: tone.label }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              {zh}
            </Text>
            <Text style={[styles.sub, { color: tone.sub }]} numberOfLines={1}>
              {sub}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    alignItems: 'stretch',
  },
  button: {
    flex: 1,
    minWidth: 0,
    minHeight: 76,
    paddingVertical: 12,
    paddingHorizontal: 5,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    ...shadow,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  disabled: { opacity: 0.38 },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
    shadowOpacity: 0.04,
    elevation: 1,
  },
  mark: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.displayMedium,
    opacity: 0.88,
  },
  label: {
    fontSize: 15,
    lineHeight: 19,
    fontFamily: fonts.display,
    textAlign: 'center',
  },
  sub: {
    fontSize: 11,
    lineHeight: 14,
    fontFamily: fonts.bodyMedium,
    opacity: 0.78,
    textAlign: 'center',
  },
});
