import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';

type Props = {
  disabled?: boolean;
  onDefer: () => void;
  onRetry: () => void;
};

/** After a second 「完全不会」: leave for later, or requeue once more this round. */
export function DeferChoice({ disabled, onDefer, onRetry }: Props) {
  const { colors, shadow } = useTheme();

  return (
    <View style={styles.col}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="留到下次 Deixar para a próxima"
        disabled={disabled}
        onPress={onDefer}
        style={({ pressed }) => [
          styles.primary,
          shadow,
          { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep },
          disabled && styles.disabled,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <Text style={[styles.primaryLabel, { color: colors.onAzulejo }]}>留到下次 · Deixar</Text>
        <Text style={[styles.hint, { color: colors.onAzulejo }]}>下次到期再出现</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="本轮再试一次 Tentar outra vez nesta ronda"
        disabled={disabled}
        onPress={onRetry}
        style={({ pressed }) => [
          styles.secondary,
          { borderColor: colors.azulejo, backgroundColor: colors.azulejoMist },
          disabled && styles.disabled,
          pressed && !disabled && styles.secondaryPressed,
        ]}
      >
        <Text style={[styles.secondaryLabel, { color: colors.azulejoDeep }]}>
          本轮再试一次 · Tentar outra vez
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  col: { width: '100%', gap: 10 },
  primary: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: radii.lg,
    borderBottomWidth: 4,
    gap: 2,
  },
  primaryLabel: { fontFamily: fonts.displayBold, fontSize: 18, textAlign: 'center' },
  hint: { fontFamily: fonts.bodyMedium, fontSize: 12, opacity: 0.9, textAlign: 'center' },
  secondary: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: radii.lg,
    borderWidth: 1.5,
  },
  secondaryLabel: { fontFamily: fonts.display, fontSize: 16, textAlign: 'center' },
  disabled: { opacity: 0.4 },
  pressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2, opacity: 0.92 },
  secondaryPressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
});
