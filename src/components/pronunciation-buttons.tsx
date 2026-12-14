import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speakPortuguese, type SpeechRate } from '@/lib/speech';
import { colors, fonts, radii } from '@/theme';

const RATES: { rate: SpeechRate; label: string }[] = [
  { rate: 0.9, label: '🔊 学习语速 0.9x' },
  { rate: 0.7, label: '🐢 更慢 0.7x' },
];

/** `clip` is the bundled pt-PT recording; without it the system voice reads `text`. */
export function PronunciationButtons({ text, clip }: { text: string; clip?: number }) {
  return (
    <View style={styles.row}>
      {RATES.map(({ rate, label }) => (
        <Pressable
          key={rate}
          accessibilityRole="button"
          accessibilityLabel={`朗读 ${rate}x`}
          onPress={() => speakPortuguese(text, rate, clip)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radii.sm,
    backgroundColor: colors.azulejoSoft,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  pressed: { backgroundColor: colors.line, transform: [{ scale: 0.97 }] },
  label: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.azulejo },
});
