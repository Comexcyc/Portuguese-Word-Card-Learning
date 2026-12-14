import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Mark } from '@/components/mark';
import { GRADES } from '@/lib/grades';
import { hapticForGrade } from '@/lib/haptics';
import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';
import type { Grade } from '@/types/word';

type Props = {
  disabled?: boolean;
  onGrade: (grade: Grade) => void;
};

/** Soft pastel chips — coral custard sea azulejo, hardest → easiest. */
export function GradeButtons({ disabled, onGrade }: Props) {
  const { grades, shadow } = useTheme();

  return (
    <View style={styles.row}>
      {GRADES.map(({ grade, zh, sub }) => {
        const tone = grades[grade];
        return (
          <Pressable
            key={grade}
            accessibilityRole="button"
            accessibilityLabel={`${zh} ${sub}`}
            disabled={disabled}
            onPress={() => {
              hapticForGrade(grade);
              onGrade(grade);
            }}
            style={({ pressed }) => [
              styles.button,
              shadow,
              {
                backgroundColor: tone.bg,
                borderColor: tone.border,
                shadowOpacity: 0.08,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 2,
              },
              disabled && styles.disabled,
              pressed && !disabled && styles.pressed,
            ]}
          >
            <Mark name={tone.mark} color={tone.label} />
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
    gap: 6,
    width: '100%',
    alignItems: 'stretch',
  },
  button: {
    flex: 1,
    minWidth: 0,
    minHeight: 64,
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: radii.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  disabled: { opacity: 0.38 },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
    shadowOpacity: 0.04,
    elevation: 1,
  },
  label: {
    fontSize: 13,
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
